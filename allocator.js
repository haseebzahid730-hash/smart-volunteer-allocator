/**
 * Smart Volunteer Allocator — Pure Allocation Engine (no DOM dependencies).
 * Implements:
 *  - Hard constraint validation & cost matrix generation
 *  - Hungarian (Kuhn-Munkres) optimal assignment on rectangular matrices
 *  - Greedy nearest-first baseline
 *  - Seeded random feasible baseline
 *  - Unassigned volunteer & unfilled slot diagnostics with actionable suggestions
 *  - Metrics calculation (priority-weighted coverage, travel distance, fairness std dev, runtime)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Allocator = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DEFAULT_WEIGHTS = {
    w1: 1,
    w2: 2,
    w3: 3,
    fairness: false,
    fairnessPenalty: 4
  };

  /**
   * Returns current high-resolution time in milliseconds.
   * @returns {number}
   */
  function nowMs() {
    if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
      return performance.now();
    }
    return Date.now();
  }

  /**
   * Computes Haversine great-circle distance in kilometers.
   * @param {number} lat1
   * @param {number} lng1
   * @param {number} lat2
   * @param {number} lng2
   * @returns {number}
   */
  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * Parses "HH:MM" into minutes since midnight. Returns NaN on invalid input.
   * @param {string} timeStr
   * @returns {number}
   */
  function parseTimeToMinutes(timeStr) {
    if (typeof timeStr !== 'string') return NaN;
    const match = /^(\d{1,2}):(\d{2})$/.exec(timeStr.trim());
    if (!match) return NaN;
    const hh = Number(match[1]);
    const mm = Number(match[2]);
    if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return NaN;
    return hh * 60 + mm;
  }

  /**
   * Expands tasks into individual demand slots according to peopleNeeded.
   * @param {Array<Object>} tasks
   * @returns {Array<Object>}
   */
  function expandTaskSlots(tasks) {
    const slots = [];
    for (let i = 0; i < tasks.length; i++) {
      const task = tasks[i];
      const needed = Math.max(0, Math.floor(Number(task.peopleNeeded) || 0));
      for (let s = 0; s < needed; s++) {
        slots.push({
          slotId: `${task.id}__slot_${s}`,
          taskId: task.id,
          slotIndex: s,
          task
        });
      }
    }
    return slots;
  }

  /**
   * Checks hard constraints and computes cost for a (volunteer, task) pair.
   * @param {Object} volunteer
   * @param {Object} task
   * @param {Object} weights
   * @param {Object} priorCounts
   * @returns {Object}
   */
  function evaluatePair(volunteer, task, weights, priorCounts) {
    const vLat = Number(volunteer.lat);
    const vLng = Number(volunteer.lng);
    const tLat = Number(task.lat);
    const tLng = Number(task.lng);

    if (![vLat, vLng, tLat, tLng].every(Number.isFinite)) {
      return { feasible: false, reason: 'coords', distanceKm: Infinity, skillPenalty: 0, skillMatch: 'none', cost: Infinity };
    }

    const distanceKm = haversineKm(vLat, vLng, tLat, tLng);
    const maxDist = Number(volunteer.maxDistanceKm);
    const reqSkill = String(task.requiredSkill || '').trim();
    const reqLower = reqSkill.toLowerCase();
    const vSkills = Array.isArray(volunteer.skills)
      ? volunteer.skills.map((s) => String(s).trim()).filter(Boolean)
      : [];

    // 1. Skill hard constraint ("General Help" accepts anyone)
    let skillPenalty = 0;
    let skillMatch = 'general';
    if (reqLower !== 'general help') {
      const idx = vSkills.findIndex((s) => s.toLowerCase() === reqLower);
      if (idx === -1) {
        return { feasible: false, reason: 'skill', distanceKm, skillPenalty: 0, skillMatch: 'none', cost: Infinity };
      }
      if (idx === 0) {
        skillPenalty = 0;
        skillMatch = 'exact';
      } else {
        skillPenalty = 1;
        skillMatch = 'secondary';
      }
    }

    // 2. Availability window hard constraint
    const vFrom = parseTimeToMinutes(volunteer.availableFrom);
    const vTo = parseTimeToMinutes(volunteer.availableTo);
    const tStart = parseTimeToMinutes(task.startTime);
    const tEnd = parseTimeToMinutes(task.endTime);

    if (
      !Number.isFinite(vFrom) ||
      !Number.isFinite(vTo) ||
      !Number.isFinite(tStart) ||
      !Number.isFinite(tEnd) ||
      vFrom >= vTo ||
      tStart >= tEnd
    ) {
      return { feasible: false, reason: 'time', distanceKm, skillPenalty, skillMatch, cost: Infinity };
    }

    if (vFrom > tStart || vTo < tEnd) {
      return { feasible: false, reason: 'time', distanceKm, skillPenalty, skillMatch, cost: Infinity };
    }

    const taskHours = (tEnd - tStart) / 60;
    const hoursPerDay = Number(volunteer.hoursPerDay);
    if (Number.isFinite(hoursPerDay) && hoursPerDay > 0 && taskHours > hoursPerDay) {
      return { feasible: false, reason: 'hours', distanceKm, skillPenalty, skillMatch, cost: Infinity };
    }

    // 3. Distance hard constraint
    if (!Number.isFinite(maxDist) || distanceKm > maxDist) {
      return { feasible: false, reason: 'distance', distanceKm, skillPenalty, skillMatch, cost: Infinity };
    }

    // Cost computation
    const w1 = Number(weights.w1 ?? DEFAULT_WEIGHTS.w1);
    const w2 = Number(weights.w2 ?? DEFAULT_WEIGHTS.w2);
    const w3 = Number(weights.w3 ?? DEFAULT_WEIGHTS.w3);
    const priority = Math.min(5, Math.max(1, Number(task.priority) || 1));
    const prior = priorCounts && priorCounts[volunteer.id] ? Number(priorCounts[volunteer.id]) : 0;
    const fairnessAdd = weights.fairness ? prior * Number(weights.fairnessPenalty ?? DEFAULT_WEIGHTS.fairnessPenalty) : 0;

    const cost = distanceKm * w1 + skillPenalty * w2 - priority * w3 + fairnessAdd;

    return {
      feasible: true,
      reason: null,
      distanceKm,
      skillPenalty,
      skillMatch,
      cost
    };
  }

  /**
   * O(n^3) Kuhn-Munkres (Hungarian) algorithm for a square cost matrix (minimization).
   * Matrix entries must be finite numbers.
   * @param {Array<Array<number>>} matrix
   * @returns {Array<number>} row -> assigned column index
   */
  function hungarianSquare(matrix) {
    const n = matrix.length;
    if (n === 0) return [];
    const m = matrix[0].length;
    const u = new Float64Array(n + 1);
    const v = new Float64Array(m + 1);
    const p = new Int32Array(m + 1);
    const way = new Int32Array(m + 1);

    for (let i = 1; i <= n; i++) {
      p[0] = i;
      let j0 = 0;
      const minv = new Float64Array(m + 1).fill(Infinity);
      const used = new Uint8Array(m + 1);
      do {
        used[j0] = 1;
        const i0 = p[j0];
        let delta = Infinity;
        let j1 = 0;
        const row = matrix[i0 - 1];
        for (let j = 1; j <= m; j++) {
          if (!used[j]) {
            const cur = row[j - 1] - u[i0] - v[j];
            if (cur < minv[j]) {
              minv[j] = cur;
              way[j] = j0;
            }
            if (minv[j] < delta) {
              delta = minv[j];
              j1 = j;
            }
          }
        }
        for (let j = 0; j <= m; j++) {
          if (used[j]) {
            u[p[j]] += delta;
            v[j] -= delta;
          } else {
            minv[j] -= delta;
          }
        }
        j0 = j1;
      } while (p[j0] !== 0);

      do {
        const j1 = way[j0];
        p[j0] = p[j1];
        j0 = j1;
      } while (j0 !== 0);
    }

    const result = new Array(n).fill(-1);
    for (let j = 1; j <= m; j++) {
      if (p[j] > 0) {
        result[p[j] - 1] = j - 1;
      }
    }
    return result;
  }

  /**
   * Builds per-volunteer x per-task pair evaluations (cached once per run).
   */
  function buildEvaluationCache(volunteers, tasks, weights, priorCounts) {
    const cache = new Map();
    for (let vi = 0; vi < volunteers.length; vi++) {
      const vol = volunteers[vi];
      for (let ti = 0; ti < tasks.length; ti++) {
        const task = tasks[ti];
        cache.set(`${vol.id}__${task.id}`, evaluatePair(vol, task, weights, priorCounts));
      }
    }
    return cache;
  }

  /**
   * Solves the assignment problem via Hungarian algorithm with rectangular padding.
   */
  function solveHungarian(volunteers, slots, pairCache) {
    const start = nowMs();
    const numV = volunteers.length;
    const numS = slots.length;

    if (numV === 0 || numS === 0) {
      return { assignments: [], timeMs: Math.max(0, nowMs() - start) };
    }

    const k = Math.max(numV, numS);
    let minCost = 0;
    let maxAbsCost = 0;

    for (let i = 0; i < numV; i++) {
      const vol = volunteers[i];
      for (let j = 0; j < numS; j++) {
        const ev = pairCache.get(`${vol.id}__${slots[j].taskId}`);
        if (ev && ev.feasible) {
          if (ev.cost < minCost) minCost = ev.cost;
          const abs = Math.abs(ev.cost);
          if (abs > maxAbsCost) maxAbsCost = abs;
        }
      }
    }

    // Large penalty so infeasible pairs are only picked if unavoidable, then dropped.
    const infeasibleCost = Math.max(1e7, (k + 1) * (maxAbsCost + 100) * 20);
    const shift = minCost < 0 ? -minCost : 0;

    const matrix = new Array(k);
    for (let i = 0; i < k; i++) {
      const row = new Array(k);
      if (i >= numV) {
        for (let j = 0; j < k; j++) {
          row[j] = shift;
        }
      } else {
        const vol = volunteers[i];
        for (let j = 0; j < k; j++) {
          if (j >= numS) {
            row[j] = shift;
          } else {
            const ev = pairCache.get(`${vol.id}__${slots[j].taskId}`);
            row[j] = ev && ev.feasible ? ev.cost + shift : infeasibleCost + shift;
          }
        }
      }
      matrix[i] = row;
    }

    const colForRow = hungarianSquare(matrix);
    const assignments = [];

    for (let i = 0; i < numV; i++) {
      const j = colForRow[i];
      if (j < 0 || j >= numS) continue;
      const vol = volunteers[i];
      const slot = slots[j];
      const ev = pairCache.get(`${vol.id}__${slot.taskId}`);
      if (!ev || !ev.feasible) continue;

      assignments.push({
        volunteerId: vol.id,
        taskId: slot.taskId,
        slotIndex: slot.slotIndex,
        distanceKm: ev.distanceKm,
        skillPenalty: ev.skillPenalty,
        skillMatch: ev.skillMatch,
        cost: ev.cost
      });
    }

    return {
      assignments,
      timeMs: Math.max(0, nowMs() - start)
    };
  }

  /**
   * Greedy nearest-first baseline: sort all feasible (volunteer, slot) pairs by distanceKm ascending.
   */
  function solveGreedy(volunteers, slots, pairCache) {
    const start = nowMs();
    const candidates = [];

    for (let i = 0; i < volunteers.length; i++) {
      const vol = volunteers[i];
      for (let j = 0; j < slots.length; j++) {
        const slot = slots[j];
        const ev = pairCache.get(`${vol.id}__${slot.taskId}`);
        if (ev && ev.feasible) {
          candidates.push({
            volunteerId: vol.id,
            taskId: slot.taskId,
            slotIndex: slot.slotIndex,
            slotId: slot.slotId,
            priority: Number(slot.task.priority) || 1,
            distanceKm: ev.distanceKm,
            skillPenalty: ev.skillPenalty,
            skillMatch: ev.skillMatch,
            cost: ev.cost
          });
        }
      }
    }

    candidates.sort((a, b) => {
      if (a.distanceKm !== b.distanceKm) return a.distanceKm - b.distanceKm;
      if (b.priority !== a.priority) return b.priority - a.priority;
      return a.cost - b.cost;
    });

    const usedVols = new Set();
    const usedSlots = new Set();
    const assignments = [];

    for (let c = 0; c < candidates.length; c++) {
      const cand = candidates[c];
      if (usedVols.has(cand.volunteerId) || usedSlots.has(cand.slotId)) continue;
      usedVols.add(cand.volunteerId);
      usedSlots.add(cand.slotId);
      assignments.push({
        volunteerId: cand.volunteerId,
        taskId: cand.taskId,
        slotIndex: cand.slotIndex,
        distanceKm: cand.distanceKm,
        skillPenalty: cand.skillPenalty,
        skillMatch: cand.skillMatch,
        cost: cand.cost
      });
    }

    return {
      assignments,
      timeMs: Math.max(0, nowMs() - start)
    };
  }

  /**
   * Mulberry32 seeded PRNG for reproducible random baseline.
   * @param {number} seed
   * @returns {Function}
   */
  function createRng(seed) {
    let a = seed >>> 0;
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * Seeded random feasible baseline: shuffles feasible pairs deterministically and assigns greedily.
   */
  function solveRandom(volunteers, slots, pairCache, seed) {
    const start = nowMs();
    const rng = createRng(Number.isFinite(seed) ? seed : 42);
    const candidates = [];

    for (let i = 0; i < volunteers.length; i++) {
      const vol = volunteers[i];
      for (let j = 0; j < slots.length; j++) {
        const slot = slots[j];
        const ev = pairCache.get(`${vol.id}__${slot.taskId}`);
        if (ev && ev.feasible) {
          candidates.push({
            volunteerId: vol.id,
            taskId: slot.taskId,
            slotIndex: slot.slotIndex,
            slotId: slot.slotId,
            distanceKm: ev.distanceKm,
            skillPenalty: ev.skillPenalty,
            skillMatch: ev.skillMatch,
            cost: ev.cost
          });
        }
      }
    }

    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = candidates[i];
      candidates[i] = candidates[j];
      candidates[j] = tmp;
    }

    const usedVols = new Set();
    const usedSlots = new Set();
    const assignments = [];

    for (let c = 0; c < candidates.length; c++) {
      const cand = candidates[c];
      if (usedVols.has(cand.volunteerId) || usedSlots.has(cand.slotId)) continue;
      usedVols.add(cand.volunteerId);
      usedSlots.add(cand.slotId);
      assignments.push({
        volunteerId: cand.volunteerId,
        taskId: cand.taskId,
        slotIndex: cand.slotIndex,
        distanceKm: cand.distanceKm,
        skillPenalty: cand.skillPenalty,
        skillMatch: cand.skillMatch,
        cost: cand.cost
      });
    }

    return {
      assignments,
      timeMs: Math.max(0, nowMs() - start)
    };
  }

  /**
   * Computes summary metrics for any assignment set.
   */
  function computeMetrics(assignments, volunteers, tasks, slots, timeMs, priorCounts) {
    const totalSlots = slots.length;
    const filledSlots = assignments.length;
    const taskMap = new Map(tasks.map((t) => [t.id, t]));

    let totalPriorityWeight = 0;
    for (let i = 0; i < slots.length; i++) {
      totalPriorityWeight += Math.min(5, Math.max(1, Number(slots[i].task.priority) || 1));
    }

    let filledPriorityWeight = 0;
    let totalDistanceKm = 0;
    let totalCost = 0;
    const assignedCounts = new Map();

    for (let i = 0; i < assignments.length; i++) {
      const a = assignments[i];
      const task = taskMap.get(a.taskId);
      const prio = task ? Math.min(5, Math.max(1, Number(task.priority) || 1)) : 1;
      filledPriorityWeight += prio;
      totalDistanceKm += Number(a.distanceKm) || 0;
      totalCost += Number(a.cost) || 0;
      assignedCounts.set(a.volunteerId, (assignedCounts.get(a.volunteerId) || 0) + 1);
    }

    const coveragePct = totalSlots > 0 ? (filledSlots / totalSlots) * 100 : 0;
    const weightedCoveragePct = totalPriorityWeight > 0 ? (filledPriorityWeight / totalPriorityWeight) * 100 : 0;
    const avgDistanceKm = filledSlots > 0 ? totalDistanceKm / filledSlots : 0;
    const unassignedCount = Math.max(0, volunteers.length - assignedCounts.size);

    // Fairness: standard deviation of assignments per volunteer (including priorCounts if provided)
    let fairnessStdDev = 0;
    if (volunteers.length > 0) {
      const counts = volunteers.map((v) => {
        const base = priorCounts && priorCounts[v.id] ? Number(priorCounts[v.id]) : 0;
        return base + (assignedCounts.get(v.id) || 0);
      });
      const mean = counts.reduce((sum, c) => sum + c, 0) / counts.length;
      const variance = counts.reduce((sum, c) => sum + (c - mean) * (c - mean), 0) / counts.length;
      fairnessStdDev = Math.sqrt(variance);
    }

    return {
      totalSlots,
      filledSlots,
      coveragePct,
      weightedCoveragePct,
      totalDistanceKm,
      avgDistanceKm,
      unassignedCount,
      fairnessStdDev,
      totalCost,
      timeMs
    };
  }

  /**
   * Generates human-readable reasons for unassigned volunteers and unfilled task slots + recruitment suggestions.
   */
  function explainUnassignedAndUnfilled(assignments, volunteers, tasks, slots, pairCache) {
    const assignedVolunteerIds = new Set(assignments.map((a) => a.volunteerId));
    const filledByTask = new Map();
    for (let i = 0; i < assignments.length; i++) {
      const a = assignments[i];
      filledByTask.set(a.taskId, (filledByTask.get(a.taskId) || 0) + 1);
    }

    const unassignedVolunteers = [];
    for (let i = 0; i < volunteers.length; i++) {
      const vol = volunteers[i];
      if (assignedVolunteerIds.has(vol.id)) continue;

      let reason = '';
      if (tasks.length === 0) {
        reason = 'No active tasks in the system';
      } else {
        let skillOk = 0;
        let timeOk = 0;
        let distOk = 0;
        let minMatchingDist = Infinity;

        for (let t = 0; t < tasks.length; t++) {
          const ev = pairCache.get(`${vol.id}__${tasks[t].id}`);
          if (!ev) continue;
          if (ev.feasible) {
            skillOk++;
            timeOk++;
            distOk++;
          } else if (ev.reason === 'time' || ev.reason === 'hours') {
            skillOk++;
          } else if (ev.reason === 'distance') {
            skillOk++;
            timeOk++;
            if (ev.distanceKm < minMatchingDist) minMatchingDist = ev.distanceKm;
          }
        }

        if (skillOk === 0) {
          const skillsLabel = Array.isArray(vol.skills) && vol.skills.length ? vol.skills.join(', ') : 'None';
          reason = `No task requires ${skillsLabel}`;
        } else if (timeOk === 0) {
          reason = `Availability (${vol.availableFrom}–${vol.availableTo}, ${vol.hoursPerDay}h) does not cover matching tasks`;
        } else if (distOk === 0) {
          const nearestNote = Number.isFinite(minMatchingDist)
            ? ` (nearest matching task is ${minMatchingDist.toFixed(1)} km away)`
            : '';
          reason = `Outside max travel distance of ${vol.maxDistanceKm} km${nearestNote}`;
        } else {
          reason = 'All feasible tasks within range were already filled by closer or higher-match volunteers';
        }
      }

      unassignedVolunteers.push({
        volunteerId: vol.id,
        name: vol.name,
        skills: vol.skills,
        reason
      });
    }

    const unfilledSlots = [];
    for (let t = 0; t < tasks.length; t++) {
      const task = tasks[t];
      const needed = Math.max(0, Math.floor(Number(task.peopleNeeded) || 0));
      const filled = filledByTask.get(task.id) || 0;
      const missing = Math.max(0, needed - filled);
      if (missing === 0) continue;

      let qualifiedTotal = 0;
      let qualifiedTime = 0;
      let qualifiedInRange = 0;
      let nearestQualifiedDist = Infinity;

      for (let v = 0; v < volunteers.length; v++) {
        const vol = volunteers[v];
        const ev = pairCache.get(`${vol.id}__${task.id}`);
        if (!ev) continue;
        if (ev.feasible) {
          qualifiedTotal++;
          qualifiedTime++;
          qualifiedInRange++;
        } else if (ev.reason === 'time' || ev.reason === 'hours') {
          qualifiedTotal++;
        } else if (ev.reason === 'distance') {
          qualifiedTotal++;
          qualifiedTime++;
          if (ev.distanceKm < nearestQualifiedDist) nearestQualifiedDist = ev.distanceKm;
        }
      }

      let reason = '';
      if (volunteers.length === 0) {
        reason = 'No volunteers registered';
      } else if (qualifiedTotal === 0) {
        reason = `No volunteer has required skill (${task.requiredSkill})`;
      } else if (qualifiedTime === 0) {
        reason = `No ${task.requiredSkill} volunteer is available during ${task.startTime}–${task.endTime}`;
      } else if (qualifiedInRange === 0) {
        const distNote = Number.isFinite(nearestQualifiedDist)
          ? ` (nearest qualified volunteer is ${nearestQualifiedDist.toFixed(1)} km away)`
          : '';
        reason = `No volunteer with ${task.requiredSkill} within range${distNote}`;
      } else {
        reason = `All ${qualifiedInRange} eligible ${task.requiredSkill} volunteer(s) were allocated to higher-priority or closer tasks`;
      }

      const areaHint = task.area ? task.area : task.title;
      const suggestion = `Recruit ${missing} more ${task.requiredSkill} volunteer${missing > 1 ? 's' : ''} near ${areaHint}`;

      unfilledSlots.push({
        taskId: task.id,
        title: task.title,
        requiredSkill: task.requiredSkill,
        priority: task.priority,
        peopleNeeded: needed,
        filledCount: filled,
        missingCount: missing,
        reason,
        suggestion
      });
    }

    return { unassignedVolunteers, unfilledSlots };
  }

  /**
   * Main allocation entry point.
   * Runs Hungarian (optimal), Greedy nearest-first, and Seeded Random baselines.
   * @param {Array<Object>} volunteers
   * @param {Array<Object>} tasks
   * @param {Object} options
   * @returns {Object}
   */
  function allocate(volunteers, tasks, options) {
    const opts = options || {};
    const safeVols = Array.isArray(volunteers) ? volunteers : [];
    const safeTasks = Array.isArray(tasks) ? tasks : [];
    const weights = Object.assign({}, DEFAULT_WEIGHTS, opts.weights || {});
    const priorCounts = opts.priorCounts || {};
    const seed = opts.seed !== undefined ? Number(opts.seed) : 42;

    const slots = expandTaskSlots(safeTasks);
    const pairCache = buildEvaluationCache(safeVols, safeTasks, weights, priorCounts);

    const hungarianRes = solveHungarian(safeVols, slots, pairCache);
    const greedyRes = solveGreedy(safeVols, slots, pairCache);
    const randomRes = solveRandom(safeVols, slots, pairCache, seed);

    const hungarianMetrics = computeMetrics(
      hungarianRes.assignments,
      safeVols,
      safeTasks,
      slots,
      hungarianRes.timeMs,
      priorCounts
    );
    const greedyMetrics = computeMetrics(
      greedyRes.assignments,
      safeVols,
      safeTasks,
      slots,
      greedyRes.timeMs,
      priorCounts
    );
    const randomMetrics = computeMetrics(
      randomRes.assignments,
      safeVols,
      safeTasks,
      slots,
      randomRes.timeMs,
      priorCounts
    );

    const diagnostics = explainUnassignedAndUnfilled(
      hungarianRes.assignments,
      safeVols,
      safeTasks,
      slots,
      pairCache
    );

    return {
      assignments: hungarianRes.assignments,
      unassignedVolunteers: diagnostics.unassignedVolunteers,
      unfilledSlots: diagnostics.unfilledSlots,
      metrics: hungarianMetrics,
      comparison: {
        hungarian: hungarianMetrics,
        greedy: greedyMetrics,
        random: randomMetrics
      },
      baselines: {
        greedy: greedyRes.assignments,
        random: randomRes.assignments
      }
    };
  }

  /**
   * Re-evaluates diagnostics and metrics after a manual edit to assignments in the UI.
   */
  function evaluateManualAssignments(manualAssignments, volunteers, tasks, options) {
    const opts = options || {};
    const safeVols = Array.isArray(volunteers) ? volunteers : [];
    const safeTasks = Array.isArray(tasks) ? tasks : [];
    const weights = Object.assign({}, DEFAULT_WEIGHTS, opts.weights || {});
    const priorCounts = opts.priorCounts || {};

    const slots = expandTaskSlots(safeTasks);
    const pairCache = buildEvaluationCache(safeVols, safeTasks, weights, priorCounts);
    const volMap = new Map(safeVols.map((v) => [v.id, v]));
    const taskMap = new Map(safeTasks.map((t) => [t.id, t]));

    const updated = manualAssignments
      .filter((a) => volMap.has(a.volunteerId) && taskMap.has(a.taskId))
      .map((a) => {
        const vol = volMap.get(a.volunteerId);
        const task = taskMap.get(a.taskId);
        const ev = pairCache.get(`${vol.id}__${task.id}`);
        const dist = ev && Number.isFinite(ev.distanceKm) ? ev.distanceKm : haversineKm(vol.lat, vol.lng, task.lat, task.lng);
        const cost = ev && ev.feasible ? ev.cost : dist * Number(weights.w1 ?? 1) - (Number(task.priority) || 1) * Number(weights.w3 ?? 3);
        return {
          volunteerId: vol.id,
          taskId: task.id,
          slotIndex: a.slotIndex || 0,
          distanceKm: dist,
          skillPenalty: ev ? ev.skillPenalty : 0,
          skillMatch: ev ? ev.skillMatch : 'manual',
          feasible: ev ? ev.feasible : false,
          infeasibleReason: ev && !ev.feasible ? ev.reason : null,
          cost
        };
      });

    const metrics = computeMetrics(updated, safeVols, safeTasks, slots, 0, priorCounts);
    const diagnostics = explainUnassignedAndUnfilled(updated, safeVols, safeTasks, slots, pairCache);

    return {
      assignments: updated,
      unassignedVolunteers: diagnostics.unassignedVolunteers,
      unfilledSlots: diagnostics.unfilledSlots,
      metrics
    };
  }

  return {
    DEFAULT_WEIGHTS,
    haversineKm,
    parseTimeToMinutes,
    expandTaskSlots,
    evaluatePair,
    hungarianSquare,
    allocate,
    evaluateManualAssignments
  };
});
