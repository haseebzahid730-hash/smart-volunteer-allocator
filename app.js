(function () {
  'use strict';

  const STORAGE_KEY = 'sva_state_v1';
  const DEFAULT_SKILLS = [
    'First Aid',
    'Medical',
    'Driving',
    'Cooking',
    'Logistics',
    'Rescue',
    'Counseling',
    'Translation',
    'General Help'
  ];

  const I18N = {
    en: {
      appTitle: 'Smart Volunteer Allocator',
      appSubtitle: 'Relief & Community Dispatch',
      statVolunteers: 'Volunteers',
      statTasks: 'Tasks',
      statSlots: 'Slots needed',
      statCoverage: 'Coverage',
      runAllocation: 'Run Allocation',
      loadDemo: 'Load Demo Data',
      cancel: 'Cancel',
      mapFallbackTitle: 'Map tiles unavailable',
      mapFallbackDesc: 'OpenStreetMap tiles could not be loaded (offline or blocked). Markers, coordinates, and allocation calculations still work normally.',
      layerVolunteers: 'Volunteers',
      layerTasks: 'Tasks',
      layerLines: 'Assignments',
      legendVolunteer: 'Volunteer',
      legendHighPrio: 'Task P4–5 (Urgent)',
      legendMedPrio: 'Task P1–3',
      legendLine: 'Assigned Route',
      togglePanel: 'Expand Panel',
      collapsePanel: 'Collapse Panel',
      tabResults: 'Results',
      tabVolunteers: 'Volunteers',
      tabTasks: 'Tasks',
      tabSimulate: 'Tune & Data',
      emptyTitle: 'Ready to Dispatch',
      emptyDesc: 'Add volunteers and tasks, or load the 40-volunteer Lahore demo scenario, then click Run Allocation.',
      metricWeightedCov: 'Priority Coverage',
      metricDistance: 'Travel Distance',
      metricUnassigned: 'Unassigned',
      metricRuntime: 'Solve Time',
      comparisonTitle: 'Algorithm Comparison',
      colMethod: 'Method',
      colCov: 'Weighted Cov',
      colAvgDist: 'Avg km',
      colTotalCost: 'Cost',
      colFairness: 'Std Dev',
      colTime: 'ms',
      diagnosticsTitle: 'Gaps & Recruitment Suggestions',
      assignmentsTitle: 'Assignments',
      exportCsv: 'Export CSV',
      filterAll: 'All matches',
      filterExact: 'Exact primary',
      filterSecondary: 'Secondary skill',
      filterGeneral: 'General Help',
      sortPriority: 'Sort: Priority',
      sortDistance: 'Sort: Distance',
      sortVolunteer: 'Sort: Volunteer',
      sortCost: 'Sort: Cost',
      colVolunteer: 'Volunteer',
      colTask: 'Task',
      colDist: 'Dist',
      colMatch: 'Match',
      colReassign: 'Reassign',
      whatsappTitle: 'WhatsApp Dispatch Messages',
      copyAll: 'Copy All',
      coordContact: 'Rabta / Contact:',
      addVolunteer: 'Add Volunteer',
      editVolunteer: 'Edit Volunteer',
      cancelEdit: 'Cancel Edit',
      labelName: 'Name *',
      labelPhone: 'Phone *',
      labelLat: 'Latitude *',
      labelLng: 'Longitude *',
      pickOnMap: 'Pick Location on Map',
      labelSkills: 'Skills * (first selected = primary skill)',
      labelFrom: 'From',
      labelTo: 'To',
      labelMaxDist: 'Max km',
      labelHours: 'Hrs/day',
      saveVolunteer: 'Save Volunteer',
      csvImportVol: 'Import / Template (CSV)',
      downloadTemplate: 'Download Template',
      chooseCsv: 'Choose Volunteers CSV file…',
      volunteerList: 'Registered Volunteers',
      addTask: 'Add Task',
      editTask: 'Edit Task',
      labelTaskTitle: 'Task Title *',
      labelReqSkill: 'Required Skill *',
      labelPeopleNeeded: 'Volunteers Needed *',
      labelPriority: 'Priority (1–5) *',
      labelStartTime: 'Start',
      labelEndTime: 'End',
      saveTask: 'Save Task',
      csvImportTask: 'Import / Template (CSV)',
      chooseTaskCsv: 'Choose Tasks CSV file…',
      taskList: 'Active Tasks',
      weightsTitle: 'Optimization Weights',
      weightsHelp: 'Cost = distance × w1 + secondarySkill × w2 − priority × w3',
      weightDistance: 'Distance Penalty (w1)',
      weightSkill: 'Secondary Skill Penalty (w2)',
      weightPriority: 'Priority Reward (w3)',
      fairnessLabel: 'Fairness Mode: penalize volunteers with prior shift assignments',
      commitRound: 'Record Current Shifts to History',
      resetHistory: 'Reset Shift History',
      whatIfTitle: '"What-If" Simulation',
      whatIfHelp: 'Test emergency changes and re-run immediately. Use Undo to restore your previous state.',
      whatIfUrgent: '+ Urgent P5 Task (Shahdara)',
      whatIfDrop: '− Remove 4 Volunteers',
      whatIfRestore: 'Undo What-If',
      skillsManagerTitle: 'Editable Skills List',
      add: 'Add',
      backupTitle: 'JSON Backup & Privacy',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      clearAll: 'Clear All Data',
      privacyTitle: 'Privacy Guarantee:',
      privacyBody: 'All volunteer phone numbers, coordinates, and task records stay strictly inside your browser (localStorage). Zero data is sent to any server. Phone numbers are masked by default.',
      openTests: 'Open Algorithm Verification Suite (tests.html)'
    },
    ur: {
      appTitle: 'Smart Volunteer Allocator',
      appSubtitle: 'Imdadi aur Community Dispatch',
      statVolunteers: 'Razakar',
      statTasks: 'Kaam',
      statSlots: 'Zaroorat',
      statCoverage: 'Coverage',
      runAllocation: 'Allocation Chalayein',
      loadDemo: 'Demo Data Load Karein',
      cancel: 'Cancel',
      mapFallbackTitle: 'Naqsha load nahi ho saka',
      mapFallbackDesc: 'OpenStreetMap tiles load nahi huay (offline ya blocked). Markers aur allocation calculations phir bhi kaam kar rahe hain.',
      layerVolunteers: 'Razakar',
      layerTasks: 'Kaam',
      layerLines: 'Assignments',
      legendVolunteer: 'Razakar (Volunteer)',
      legendHighPrio: 'Fauri Kaam P4–5',
      legendMedPrio: 'Kaam P1–3',
      legendLine: 'Assigned Rasta',
      togglePanel: 'Panel Kholain',
      collapsePanel: 'Panel Band Karein',
      tabResults: 'Nataij',
      tabVolunteers: 'Razakar',
      tabTasks: 'Kaam',
      tabSimulate: 'Tarteeb & Data',
      emptyTitle: 'Dispatch ke liye Tayyar',
      emptyDesc: 'Razakar aur kaam shamil karein, ya Lahore ka 40-volunteer demo data load kar ke Allocation Chalayein par click karein.',
      metricWeightedCov: 'Priority Coverage',
      metricDistance: 'Safar ka Faasla',
      metricUnassigned: 'Bina Kaam',
      metricRuntime: 'Waqt (ms)',
      comparisonTitle: 'Algorithms ka Muqabla',
      colMethod: 'Tareeqa',
      colCov: 'Weighted Cov',
      colAvgDist: 'Ausat km',
      colTotalCost: 'Cost',
      colFairness: 'Std Dev',
      colTime: 'ms',
      diagnosticsTitle: 'Kami aur Recruitment Mashwaray',
      assignmentsTitle: 'Assignments',
      exportCsv: 'CSV Download',
      filterAll: 'Sab matches',
      filterExact: 'Bunyadi maharat',
      filterSecondary: 'Doosri maharat',
      filterGeneral: 'General Help',
      sortPriority: 'Tarteeb: Priority',
      sortDistance: 'Tarteeb: Faasla',
      sortVolunteer: 'Tarteeb: Naam',
      sortCost: 'Tarteeb: Cost',
      colVolunteer: 'Razakar',
      colTask: 'Kaam',
      colDist: 'Faasla',
      colMatch: 'Match',
      colReassign: 'Tabdeel karein',
      whatsappTitle: 'WhatsApp Dispatch Paigham',
      copyAll: 'Sab Copy Karein',
      coordContact: 'Rabta Number:',
      addVolunteer: 'Naya Razakar Shamil Karein',
      editVolunteer: 'Razakar Edit Karein',
      cancelEdit: 'Edit Cancel',
      labelName: 'Naam *',
      labelPhone: 'Phone Number *',
      labelLat: 'Latitude *',
      labelLng: 'Longitude *',
      pickOnMap: 'Naqshay se Jagah Chunein',
      labelSkills: 'Maharat * (pehli chuni skill primary hogi)',
      labelFrom: 'Shuru',
      labelTo: 'Khatam',
      labelMaxDist: 'Had (km)',
      labelHours: 'Ghantay/din',
      saveVolunteer: 'Razakar Save Karein',
      csvImportVol: 'CSV Import / Template',
      downloadTemplate: 'Template Download',
      chooseCsv: 'Volunteers CSV file chunein…',
      volunteerList: 'Mojooda Razakar',
      addTask: 'Naya Kaam Shamil Karein',
      editTask: 'Kaam Edit Karein',
      labelTaskTitle: 'Kaam ka Unwan *',
      labelReqSkill: 'Zaroori Maharat *',
      labelPeopleNeeded: 'Kitnay Log Chahiye *',
      labelPriority: 'Ahmiyat / Priority (1–5) *',
      labelStartTime: 'Shuru Waqt',
      labelEndTime: 'Khatam Waqt',
      saveTask: 'Kaam Save Karein',
      csvImportTask: 'CSV Import / Template',
      chooseTaskCsv: 'Tasks CSV file chunein…',
      taskList: 'Mojooda Kaam',
      weightsTitle: 'Optimization Weights',
      weightsHelp: 'Cost = distance × w1 + secondarySkill × w2 − priority × w3',
      weightDistance: 'Faaslay ka Wazan (w1)',
      weightSkill: 'Secondary Skill Wazan (w2)',
      weightPriority: 'Priority Inam (w3)',
      fairnessLabel: 'Fairness Mode: pehlay se assigned razakaron ko kam tarjeeh dein',
      commitRound: 'Mojooda Shifts History mein Darj Karein',
      resetHistory: 'Shift History Saaf Karein',
      whatIfTitle: '"What-If" Tajurba',
      whatIfHelp: 'Fauri tabdeeli check karein aur dobara allocation chalayein.',
      whatIfUrgent: '+ Fauri P5 Kaam (Shahdara)',
      whatIfDrop: '− 4 Razakar Kam Karein',
      whatIfRestore: 'Wapis Purana State',
      skillsManagerTitle: 'Maharat (Skills) List',
      add: 'Shamil',
      backupTitle: 'JSON Backup aur Privacy',
      exportJson: 'JSON Export',
      importJson: 'JSON Import',
      clearAll: 'Sara Data Saaf Karein',
      privacyTitle: 'Privacy ki Zamanat:',
      privacyBody: 'Tamam phone numbers aur data sirf aap ke browser (localStorage) mein rehta hai. Koi data kisi server par nahi bheja jata.',
      openTests: 'Algorithm Test Suite Kholain (tests.html)'
    }
  };

  // Application State
  const state = {
    volunteers: [],
    tasks: [],
    skills: DEFAULT_SKILLS.slice(),
    weights: { w1: 1, w2: 2, w3: 3, fairness: false, fairnessPenalty: 4 },
    priorCounts: {},
    allocation: null,
    lang: 'en',
    theme: 'light',
    layers: { volunteers: true, tasks: true, lines: true },
    revealedPhones: new Set(),
    selectedSkillsOrder: ['First Aid'],
    pickMode: null,
    whatIfSnapshot: null
  };

  // Map references
  let map = null;
  let volunteerLayer = null;
  let taskLayer = null;
  let lineLayer = null;
  let toastTimer = null;

  // ---------- Helpers ----------

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function maskPhone(phone) {
    const str = String(phone || '').trim();
    if (!str) return '—';
    if (str.length <= 4) return '••••';
    return `${str.slice(0, Math.min(7, str.length - 4))} •••• ${str.slice(-3)}`;
  }

  function showToast(message) {
    const el = document.getElementById('status-toast');
    if (!el) return;
    el.textContent = message;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.textContent = '';
    }, 4500);
  }

  function saveState() {
    try {
      const payload = {
        volunteers: state.volunteers,
        tasks: state.tasks,
        skills: state.skills,
        weights: state.weights,
        priorCounts: state.priorCounts,
        lang: state.lang,
        theme: state.theme
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn('localStorage save failed:', err);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.volunteers)) state.volunteers = parsed.volunteers;
      if (Array.isArray(parsed.tasks)) state.tasks = parsed.tasks;
      if (Array.isArray(parsed.skills) && parsed.skills.length) state.skills = parsed.skills;
      if (parsed.weights && typeof parsed.weights === 'object') {
        state.weights = Object.assign({}, state.weights, parsed.weights);
      }
      if (parsed.priorCounts && typeof parsed.priorCounts === 'object') {
        state.priorCounts = parsed.priorCounts;
      }
      if (parsed.lang === 'ur' || parsed.lang === 'en') state.lang = parsed.lang;
      if (parsed.theme === 'dark' || parsed.theme === 'light') state.theme = parsed.theme;
    } catch (err) {
      console.warn('localStorage load failed:', err);
    }
  }

  // ---------- Demo Data Generator (Lahore: 40 volunteers, 12 tasks) ----------

  function generateLahoreDemoData() {
    const areas = [
      { name: 'Gulberg', lat: 31.5102, lng: 74.3441 },
      { name: 'Johar Town', lat: 31.4697, lng: 74.2728 },
      { name: 'Model Town', lat: 31.4805, lng: 74.3239 },
      { name: 'DHA', lat: 31.4622, lng: 74.4086 },
      { name: 'Shahdara', lat: 31.6177, lng: 74.2877 },
      { name: 'Township', lat: 31.4526, lng: 74.3039 },
      { name: 'Iqbal Town', lat: 31.5125, lng: 74.2845 },
      { name: 'Mughalpura', lat: 31.5645, lng: 74.3771 },
      { name: 'Data Darbar', lat: 31.5762, lng: 74.3075 },
      { name: 'Thokar', lat: 31.4682, lng: 74.2211 }
    ];

    const names = [
      'Ali Raza', 'Ayesha Siddiqui', 'Bilal Ahmed', 'Fatima Noor', 'Hamza Tariq',
      'Zainab Malik', 'Usman Ghani', 'Hira Khalid', 'Saad Mahmood', 'Mariam Javed',
      'Omar Farooq', 'Sana Iqbal', 'Hassan Nawaz', 'Khadija Butt', 'Faisal Qureshi',
      'Nadia Sheikh', 'Kamran Akmal', 'Amna Yousaf', 'Taimoor Khan', 'Rabia Aslam',
      'Waqas Munir', 'Maham Zahid', 'Salman Haider', 'Sidra Batool', 'Imran Abbas',
      'Mahnoor Altaf', 'Junaid Jamshed', 'Anum Saeed', 'Zeeshan Ali', 'Bushra Anwar',
      'Danish Aziz', 'Noreen Fatima', 'Adnan Sami', 'Sadia Rashid', 'Fahad Mustafa',
      'Iqra Aziz', 'Haris Rauf', 'Kinza Hashmi', 'Shahzad Roy', 'Mehwish Hayat'
    ];

    // Deterministic pseudo-random offsets around Lahore neighborhoods
    let seed = 109;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    const skillProfiles = [
      ['First Aid', 'General Help'],
      ['Medical', 'First Aid'],
      ['Driving', 'Logistics'],
      ['Cooking', 'General Help'],
      ['Logistics', 'Driving'],
      ['Rescue', 'First Aid'],
      ['Counseling', 'Translation'],
      ['Translation', 'General Help'],
      ['General Help', 'Cooking'],
      ['First Aid', 'Rescue']
    ];

    const windows = [
      { from: '07:00', to: '16:00', hrs: 8 },
      { from: '08:00', to: '18:00', hrs: 8 },
      { from: '08:00', to: '15:00', hrs: 6 },
      { from: '09:00', to: '19:00', hrs: 8 },
      { from: '10:00', to: '20:00', hrs: 6 },
      { from: '07:30', to: '14:30', hrs: 6 }
    ];

    const volunteers = names.map((name, i) => {
      // Keep Shahdara slightly underserved so an urgent Shahdara task leaves unfilled slots
      const areaIdx = i === 38 ? 4 : (i % 9 === 4 ? 0 : i % areas.length);
      const area = areas[areaIdx];
      const latOffset = (rand() - 0.5) * 0.022;
      const lngOffset = (rand() - 0.5) * 0.024;
      const profile = i === 38 ? ['First Aid', 'General Help'] : skillProfiles[i % skillProfiles.length];
      const win = windows[i % windows.length];
      const maxDistanceKm = areaIdx === 4 ? 6 : 7 + (i % 6);
      const phoneSuffix = String(1000000 + i * 21371).slice(0, 7);

      return {
        id: `vol_${i + 1}`,
        name,
        phone: `+92 30${i % 5} ${phoneSuffix}`,
        lat: Number((area.lat + latOffset).toFixed(4)),
        lng: Number((area.lng + lngOffset).toFixed(4)),
        skills: profile.slice(),
        availableFrom: win.from,
        availableTo: win.to,
        maxDistanceKm,
        hoursPerDay: win.hrs
      };
    });

    const tasks = [
      {
        id: 'task_1',
        title: 'Johar Town First Aid & Smog Camp',
        area: 'Johar Town',
        lat: 31.4697,
        lng: 74.2728,
        requiredSkill: 'First Aid',
        peopleNeeded: 3,
        priority: 5,
        startTime: '09:00',
        endTime: '13:00'
      },
      {
        id: 'task_2',
        title: 'Shahdara Flood Boat Rescue',
        area: 'Shahdara',
        lat: 31.6192,
        lng: 74.2861,
        requiredSkill: 'Rescue',
        peopleNeeded: 3,
        priority: 5,
        startTime: '08:00',
        endTime: '13:00'
      },
      {
        id: 'task_3',
        title: 'Gulberg Mobile Medical Triage',
        area: 'Gulberg',
        lat: 31.5108,
        lng: 74.3455,
        requiredSkill: 'Medical',
        peopleNeeded: 2,
        priority: 5,
        startTime: '09:00',
        endTime: '14:00'
      },
      {
        id: 'task_4',
        title: 'Model Town Ration Supply Convoy',
        area: 'Model Town',
        lat: 31.4812,
        lng: 74.3245,
        requiredSkill: 'Driving',
        peopleNeeded: 2,
        priority: 4,
        startTime: '09:00',
        endTime: '13:00'
      },
      {
        id: 'task_5',
        title: 'Data Darbar Community Kitchen',
        area: 'Data Darbar',
        lat: 31.5762,
        lng: 74.3075,
        requiredSkill: 'Cooking',
        peopleNeeded: 3,
        priority: 4,
        startTime: '10:00',
        endTime: '14:00'
      },
      {
        id: 'task_6',
        title: 'DHA Relief Warehouse Dispatch',
        area: 'DHA',
        lat: 31.4622,
        lng: 74.4086,
        requiredSkill: 'Logistics',
        peopleNeeded: 2,
        priority: 3,
        startTime: '09:00',
        endTime: '14:00'
      },
      {
        id: 'task_7',
        title: 'Township Trauma & Family Counseling',
        area: 'Township',
        lat: 31.4526,
        lng: 74.3039,
        requiredSkill: 'Counseling',
        peopleNeeded: 2,
        priority: 3,
        startTime: '10:00',
        endTime: '14:00'
      },
      {
        id: 'task_8',
        title: 'Iqbal Town Shelter Registration',
        area: 'Iqbal Town',
        lat: 31.5125,
        lng: 74.2845,
        requiredSkill: 'General Help',
        peopleNeeded: 3,
        priority: 2,
        startTime: '09:00',
        endTime: '13:00'
      },
      {
        id: 'task_9',
        title: 'Mughalpura Clinic Triage',
        area: 'Mughalpura',
        lat: 31.5645,
        lng: 74.3771,
        requiredSkill: 'First Aid',
        peopleNeeded: 2,
        priority: 4,
        startTime: '08:30',
        endTime: '12:30'
      },
      {
        id: 'task_10',
        title: 'Thokar Relief Drop-Off Shuttle',
        area: 'Thokar',
        lat: 31.4682,
        lng: 74.2211,
        requiredSkill: 'Driving',
        peopleNeeded: 2,
        priority: 3,
        startTime: '09:00',
        endTime: '13:00'
      },
      {
        id: 'task_11',
        title: 'Gulberg Helpline Translation Desk',
        area: 'Gulberg',
        lat: 31.5145,
        lng: 74.3490,
        requiredSkill: 'Translation',
        peopleNeeded: 2,
        priority: 2,
        startTime: '10:00',
        endTime: '14:00'
      },
      {
        id: 'task_12',
        title: 'Township Water & Hygiene Packing',
        area: 'Township',
        lat: 31.4555,
        lng: 74.3095,
        requiredSkill: 'General Help',
        peopleNeeded: 2,
        priority: 1,
        startTime: '10:00',
        endTime: '14:00'
      }
    ];

    return { volunteers, tasks };
  }

  // ---------- Map Setup & Rendering ----------

  function initMap() {
    const container = document.getElementById('map');
    const fallbackEl = document.getElementById('map-tile-fallback');
    if (typeof L === 'undefined' || !container) {
      if (fallbackEl) fallbackEl.classList.remove('hidden');
      return;
    }

    map = L.map(container, { zoomControl: true }).setView([31.5204, 74.3587], 12);

    const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    });

    let tileErrors = 0;
    tileLayer.on('tileerror', () => {
      tileErrors++;
      if (tileErrors >= 3 && fallbackEl) {
        fallbackEl.classList.remove('hidden');
      }
    });
    tileLayer.on('tileload', () => {
      if (fallbackEl && tileErrors === 0) {
        fallbackEl.classList.add('hidden');
      }
    });

    tileLayer.addTo(map);
    volunteerLayer = L.layerGroup().addTo(map);
    taskLayer = L.layerGroup().addTo(map);
    lineLayer = L.layerGroup().addTo(map);

    map.on('click', (e) => {
      if (!state.pickMode) return;
      const lat = e.latlng.lat.toFixed(4);
      const lng = e.latlng.lng.toFixed(4);
      if (state.pickMode === 'volunteer') {
        document.getElementById('vol-lat').value = lat;
        document.getElementById('vol-lng').value = lng;
      } else if (state.pickMode === 'task') {
        document.getElementById('task-lat').value = lat;
        document.getElementById('task-lng').value = lng;
      }
      setPickMode(null);
      showToast(`Coordinates selected: ${lat}, ${lng}`);
    });
  }

  function priorityColor(priority) {
    const p = Number(priority);
    if (p >= 5) return '#b91c1c';
    if (p === 4) return '#dc2626';
    if (p === 3) return '#d97706';
    if (p === 2) return '#ca8a04';
    return '#64748b';
  }

  function renderMap() {
    if (!map) return;

    volunteerLayer.clearLayers();
    taskLayer.clearLayers();
    lineLayer.clearLayers();

    const volMap = new Map(state.volunteers.map((v) => [v.id, v]));
    const taskMap = new Map(state.tasks.map((t) => [t.id, t]));

    if (state.layers.volunteers) {
      state.volunteers.forEach((v) => {
        const marker = L.circleMarker([v.lat, v.lng], {
          radius: 7,
          color: '#1d4ed8',
          weight: 2,
          fillColor: '#3b82f6',
          fillOpacity: 0.85
        });
        const popupHtml = `
          <div>
            <strong>${escapeHtml(v.name)}</strong><br/>
            Skills: ${escapeHtml((v.skills || []).join(', '))}<br/>
            Window: ${escapeHtml(v.availableFrom)}–${escapeHtml(v.availableTo)}<br/>
            Max range: ${escapeHtml(v.maxDistanceKm)} km<br/>
            Phone: ${escapeHtml(maskPhone(v.phone))}
          </div>
        `;
        marker.bindPopup(popupHtml);
        marker.addTo(volunteerLayer);
      });
    }

    if (state.layers.tasks) {
      state.tasks.forEach((t) => {
        const prio = Math.min(5, Math.max(1, Number(t.priority) || 1));
        const color = priorityColor(prio);
        const marker = L.circleMarker([t.lat, t.lng], {
          radius: 6 + prio * 2.2,
          color: '#ffffff',
          weight: 2,
          fillColor: color,
          fillOpacity: 0.9
        });
        const popupHtml = `
          <div>
            <strong>${escapeHtml(t.title)}</strong><br/>
            Priority: P${prio} &middot; Need: ${escapeHtml(t.peopleNeeded)}<br/>
            Skill: ${escapeHtml(t.requiredSkill)}<br/>
            Time: ${escapeHtml(t.startTime)}–${escapeHtml(t.endTime)}
          </div>
        `;
        marker.bindPopup(popupHtml);
        marker.addTo(taskLayer);
      });
    }

    if (state.layers.lines && state.allocation && Array.isArray(state.allocation.assignments)) {
      state.allocation.assignments.forEach((a) => {
        const v = volMap.get(a.volunteerId);
        const t = taskMap.get(a.taskId);
        if (!v || !t) return;
        const line = L.polyline(
          [
            [v.lat, v.lng],
            [t.lat, t.lng]
          ],
          {
            color: priorityColor(t.priority),
            weight: 2.5,
            opacity: 0.78,
            dashArray: a.skillMatch === 'secondary' ? '6 5' : null
          }
        );
        line.bindTooltip(
          `${escapeHtml(v.name)} → ${escapeHtml(t.title)} (${a.distanceKm.toFixed(1)} km)`,
          { sticky: true }
        );
        line.addTo(lineLayer);
      });
    }
  }

  function fitMapToData() {
    if (!map) return;
    const pts = [];
    state.volunteers.forEach((v) => pts.push([v.lat, v.lng]));
    state.tasks.forEach((t) => pts.push([t.lat, t.lng]));
    if (pts.length > 0) {
      map.fitBounds(pts, { padding: [32, 32], maxZoom: 13 });
    }
  }

  function setPickMode(mode) {
    state.pickMode = mode;
    const banner = document.getElementById('map-pick-banner');
    const text = document.getElementById('map-pick-text');
    if (!banner || !text) return;
    if (mode) {
      text.textContent =
        mode === 'volunteer'
          ? 'Click anywhere on the map to set volunteer location.'
          : 'Click anywhere on the map to set task location.';
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  // ---------- Allocation Execution ----------

  function runAllocation() {
    if (typeof window.Allocator === 'undefined') {
      showToast('Allocator module not loaded.');
      return;
    }

    const result = window.Allocator.allocate(state.volunteers, state.tasks, {
      weights: state.weights,
      priorCounts: state.priorCounts,
      seed: 42
    });
    state.allocation = result;
    renderAll();

    const cov = result.metrics.weightedCoveragePct.toFixed(0);
    showToast(
      state.lang === 'ur'
        ? `Allocation mukammal: ${result.assignments.length}/${result.metrics.totalSlots} slots (${cov}% weighted coverage).`
        : `Allocation complete: ${result.assignments.length}/${result.metrics.totalSlots} slots filled (${cov}% priority coverage).`
    );
  }

  function recomputeManualAllocation(updatedAssignments) {
    const manualRes = window.Allocator.evaluateManualAssignments(
      updatedAssignments,
      state.volunteers,
      state.tasks,
      { weights: state.weights, priorCounts: state.priorCounts }
    );
    state.allocation = Object.assign({}, state.allocation, {
      assignments: manualRes.assignments,
      unassignedVolunteers: manualRes.unassignedVolunteers,
      unfilledSlots: manualRes.unfilledSlots,
      metrics: manualRes.metrics
    });
    renderAll();
  }

  // ---------- Rendering ----------

  function renderSummaryBar() {
    const totalSlots = state.tasks.reduce(
      (sum, t) => sum + Math.max(0, Math.floor(Number(t.peopleNeeded) || 0)),
      0
    );
    document.getElementById('stat-volunteers').textContent = String(state.volunteers.length);
    document.getElementById('stat-tasks').textContent = String(state.tasks.length);
    document.getElementById('stat-slots').textContent = String(totalSlots);
    const covEl = document.getElementById('stat-coverage');
    if (state.allocation && totalSlots > 0) {
      covEl.textContent = `${state.allocation.metrics.weightedCoveragePct.toFixed(0)}%`;
    } else {
      covEl.textContent = '—';
    }
  }

  function renderResults() {
    const emptyEl = document.getElementById('results-empty');
    const contentEl = document.getElementById('results-content');

    if (!state.allocation || (state.volunteers.length === 0 && state.tasks.length === 0)) {
      emptyEl.classList.remove('hidden');
      contentEl.classList.add('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    contentEl.classList.remove('hidden');

    const m = state.allocation.metrics;
    document.getElementById('m-weighted-cov').textContent = `${m.weightedCoveragePct.toFixed(1)}%`;
    document.getElementById('m-raw-cov').textContent = `${m.filledSlots} / ${m.totalSlots} slots (${m.coveragePct.toFixed(0)}%)`;
    document.getElementById('m-avg-dist').textContent = `${m.avgDistanceKm.toFixed(1)} km`;
    document.getElementById('m-total-dist').textContent = `${m.totalDistanceKm.toFixed(1)} km total`;
    document.getElementById('m-unassigned').textContent = String(m.unassignedCount);
    document.getElementById('m-fairness').textContent = `σ = ${m.fairnessStdDev.toFixed(2)}`;
    document.getElementById('m-time').textContent = `${m.timeMs.toFixed(2)} ms`;
    document.getElementById('m-cost').textContent = `Cost: ${m.totalCost.toFixed(1)}`;

    // Comparison Table
    const compBody = document.getElementById('comparison-tbody');
    compBody.innerHTML = '';
    if (state.allocation.comparison) {
      const rows = [
        { key: 'Hungarian (Optimal)', data: state.allocation.comparison.hungarian, highlight: true },
        { key: 'Greedy (Nearest)', data: state.allocation.comparison.greedy, highlight: false },
        { key: 'Random (Seeded)', data: state.allocation.comparison.random, highlight: false }
      ];
      rows.forEach((r) => {
        const tr = document.createElement('tr');
        if (r.highlight) tr.className = 'highlight-row';
        tr.innerHTML = `
          <td><strong>${escapeHtml(r.key)}</strong></td>
          <td>${r.data.weightedCoveragePct.toFixed(1)}%</td>
          <td>${r.data.avgDistanceKm.toFixed(2)}</td>
          <td>${r.data.totalCost.toFixed(1)}</td>
          <td>${r.data.fairnessStdDev.toFixed(2)}</td>
          <td>${r.data.timeMs.toFixed(2)}</td>
        `;
        compBody.appendChild(tr);
      });
    }

    // Diagnostics: Unfilled Slots & Unassigned Volunteers
    const unfilledEl = document.getElementById('unfilled-list');
    unfilledEl.innerHTML = '';
    if (state.allocation.unfilledSlots.length === 0) {
      const okDiv = document.createElement('div');
      okDiv.className = 'diag-card';
      okDiv.textContent =
        state.tasks.length === 0
          ? 'No tasks added yet.'
          : 'All task slots are 100% filled.';
      unfilledEl.appendChild(okDiv);
    } else {
      state.allocation.unfilledSlots.forEach((u) => {
        const card = document.createElement('div');
        card.className = 'diag-card diag-card-warn';
        card.innerHTML = `
          <div class="diag-title">${escapeHtml(u.title)} — ${u.missingCount}/${u.peopleNeeded} unfilled (P${escapeHtml(u.priority)})</div>
          <div class="diag-reason">${escapeHtml(u.reason)}</div>
          <div class="diag-suggestion">Suggestion: ${escapeHtml(u.suggestion)}</div>
        `;
        unfilledEl.appendChild(card);
      });
    }

    const unassignedSummary = document.getElementById('unassigned-summary');
    const unassignedList = document.getElementById('unassigned-list');
    const unList = state.allocation.unassignedVolunteers;
    unassignedSummary.textContent = `Unassigned Volunteers (${unList.length})`;
    unassignedList.innerHTML = '';
    if (unList.length === 0) {
      const d = document.createElement('div');
      d.className = 'diag-card';
      d.textContent = 'Every volunteer is assigned.';
      unassignedList.appendChild(d);
    } else {
      unList.forEach((uv) => {
        const card = document.createElement('div');
        card.className = 'diag-card';
        card.innerHTML = `
          <div class="diag-title">${escapeHtml(uv.name)} <span class="help-text">(${escapeHtml((uv.skills || []).join(', '))})</span></div>
          <div class="diag-reason">${escapeHtml(uv.reason)}</div>
        `;
        unassignedList.appendChild(card);
      });
    }

    renderAssignmentsTable();
    renderWhatsAppMessages();
  }

  function renderAssignmentsTable() {
    const tbody = document.getElementById('assignments-tbody');
    tbody.innerHTML = '';
    if (!state.allocation) return;

    const volMap = new Map(state.volunteers.map((v) => [v.id, v]));
    const taskMap = new Map(state.tasks.map((t) => [t.id, t]));
    const filledPerTask = new Map();
    state.allocation.assignments.forEach((a) => {
      filledPerTask.set(a.taskId, (filledPerTask.get(a.taskId) || 0) + 1);
    });

    const query = (document.getElementById('filter-search').value || '').trim().toLowerCase();
    const matchFilter = document.getElementById('filter-match').value;
    const sortBy = document.getElementById('sort-assignments').value;

    let rows = state.allocation.assignments.map((a, idx) => {
      const v = volMap.get(a.volunteerId);
      const t = taskMap.get(a.taskId);
      return { a, idx, v, t };
    }).filter((item) => item.v && item.t);

    if (query) {
      rows = rows.filter(
        ({ v, t }) =>
          v.name.toLowerCase().includes(query) ||
          t.title.toLowerCase().includes(query) ||
          t.requiredSkill.toLowerCase().includes(query)
      );
    }

    if (matchFilter !== 'all') {
      rows = rows.filter(({ a }) => a.skillMatch === matchFilter);
    }

    rows.sort((x, y) => {
      if (sortBy === 'distance') return x.a.distanceKm - y.a.distanceKm;
      if (sortBy === 'volunteer') return x.v.name.localeCompare(y.v.name);
      if (sortBy === 'cost') return x.a.cost - y.a.cost;
      return (Number(y.t.priority) || 1) - (Number(x.t.priority) || 1);
    });

    if (rows.length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td colspan="5" class="help-text">No assignments match the current filter.</td>`;
      tbody.appendChild(tr);
      return;
    }

    rows.forEach(({ a, v, t }) => {
      const tr = document.createElement('tr');
      const matchBadgeClass =
        a.skillMatch === 'exact'
          ? 'badge-exact'
          : a.skillMatch === 'secondary'
          ? 'badge-secondary'
          : a.skillMatch === 'general'
          ? 'badge-general'
          : 'badge-manual';
      const matchLabel =
        a.skillMatch === 'exact'
          ? 'Exact'
          : a.skillMatch === 'secondary'
          ? 'Secondary'
          : a.skillMatch === 'general'
          ? 'General'
          : a.feasible === false
          ? 'Override'
          : 'Manual';

      const select = document.createElement('select');
      select.className = 'input reassign-select';
      select.setAttribute('aria-label', `Reassign ${v.name}`);

      const optUnassign = document.createElement('option');
      optUnassign.value = '__UNASSIGN__';
      optUnassign.textContent = '— Unassign —';
      select.appendChild(optUnassign);

      state.tasks.forEach((taskOpt) => {
        const opt = document.createElement('option');
        opt.value = taskOpt.id;
        const filled = filledPerTask.get(taskOpt.id) || 0;
        const needed = Number(taskOpt.peopleNeeded) || 0;
        const isCurrent = taskOpt.id === t.id;
        const isFull = !isCurrent && filled >= needed;
        opt.textContent = `${taskOpt.title} (${filled}/${needed})${isFull ? ' [Full]' : ''}`;
        if (isCurrent) opt.selected = true;
        if (isFull) opt.disabled = true;
        select.appendChild(opt);
      });

      select.addEventListener('change', (ev) => {
        const newTaskId = ev.target.value;
        const nextAssignments = state.allocation.assignments.filter(
          (item) => item.volunteerId !== v.id
        );
        if (newTaskId !== '__UNASSIGN__') {
          nextAssignments.push({
            volunteerId: v.id,
            taskId: newTaskId,
            slotIndex: 0
          });
        }
        recomputeManualAllocation(nextAssignments);
        showToast(`Updated assignment for ${v.name}.`);
      });

      tr.innerHTML = `
        <td><strong>${escapeHtml(v.name)}</strong></td>
        <td>${escapeHtml(t.title)} <span class="badge badge-p${Math.min(5, Math.max(1, Number(t.priority) || 1))}">P${escapeHtml(t.priority)}</span></td>
        <td>${a.distanceKm.toFixed(1)} km</td>
        <td><span class="badge ${matchBadgeClass}">${matchLabel}</span></td>
        <td></td>
      `;
      tr.lastElementChild.appendChild(select);
      tbody.appendChild(tr);
    });
  }

  function formatWhatsAppMessage(vol, task, distKm, contact) {
    if (state.lang === 'ur') {
      return `Salam ${vol.name}, aap ko ${task.startTime}–${task.endTime} baje ${task.title} (${task.requiredSkill}) par jana hai. Faasla: ${distKm.toFixed(1)} km. Rabta: ${contact}`;
    }
    return `Salam ${vol.name}, you have been assigned to ${task.title} (${task.requiredSkill}) from ${task.startTime} to ${task.endTime} (${distKm.toFixed(1)} km away). Contact: ${contact}`;
  }

  function renderWhatsAppMessages() {
    const container = document.getElementById('whatsapp-list');
    container.innerHTML = '';
    if (!state.allocation || state.allocation.assignments.length === 0) {
      container.innerHTML = `<p class="help-text">Run allocation to generate WhatsApp dispatch messages.</p>`;
      return;
    }

    const volMap = new Map(state.volunteers.map((v) => [v.id, v]));
    const taskMap = new Map(state.tasks.map((t) => [t.id, t]));
    const contact = document.getElementById('wa-contact-input').value.trim() || 'Relief Desk';

    state.allocation.assignments.forEach((a) => {
      const v = volMap.get(a.volunteerId);
      const t = taskMap.get(a.taskId);
      if (!v || !t) return;
      const msg = formatWhatsAppMessage(v, t, a.distanceKm, contact);

      const card = document.createElement('div');
      card.className = 'wa-card';
      const head = document.createElement('div');
      head.className = 'section-header-row';
      head.innerHTML = `<strong>${escapeHtml(v.name)}</strong>`;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-small btn-secondary';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', () => copyText(msg, `Copied message for ${v.name}`));
      head.appendChild(copyBtn);

      const p = document.createElement('p');
      p.className = 'wa-message-text';
      p.textContent = msg;

      card.appendChild(head);
      card.appendChild(p);
      container.appendChild(card);
    });
  }

  function copyText(text, toastMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(toastMsg),
        () => fallbackCopy(text, toastMsg)
      );
    } else {
      fallbackCopy(text, toastMsg);
    }
  }

  function fallbackCopy(text, toastMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(toastMsg);
    } catch (err) {
      showToast('Copy failed — please select text manually.');
    }
    document.body.removeChild(ta);
  }

  function renderSkillsControls() {
    // Volunteer form skill picker
    const picker = document.getElementById('vol-skills-picker');
    picker.innerHTML = '';
    state.skills.forEach((skill) => {
      const idx = state.selectedSkillsOrder.indexOf(skill);
      const isSelected = idx !== -1;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `skill-chip${isSelected ? ' selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.textContent = isSelected && idx === 0 ? `★ ${skill}` : skill;
      btn.addEventListener('click', () => {
        if (isSelected) {
          state.selectedSkillsOrder = state.selectedSkillsOrder.filter((s) => s !== skill);
        } else {
          state.selectedSkillsOrder.push(skill);
        }
        renderSkillsControls();
      });
      picker.appendChild(btn);
    });

    // Task required skill dropdown
    const taskSkillSelect = document.getElementById('task-skill');
    const currentVal = taskSkillSelect.value;
    taskSkillSelect.innerHTML = '';
    state.skills.forEach((skill) => {
      const opt = document.createElement('option');
      opt.value = skill;
      opt.textContent = skill;
      taskSkillSelect.appendChild(opt);
    });
    if (state.skills.includes(currentVal)) {
      taskSkillSelect.value = currentVal;
    }

    // Editable Skills Manager
    const mgrList = document.getElementById('skills-manager-list');
    mgrList.innerHTML = '';
    state.skills.forEach((skill) => {
      const chip = document.createElement('span');
      chip.className = 'skill-chip';
      chip.textContent = skill;
      if (skill !== 'General Help') {
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'skill-chip-remove';
        rm.setAttribute('aria-label', `Remove skill ${skill}`);
        rm.textContent = '×';
        rm.addEventListener('click', () => {
          state.skills = state.skills.filter((s) => s !== skill);
          state.selectedSkillsOrder = state.selectedSkillsOrder.filter((s) => s !== skill);
          saveState();
          renderSkillsControls();
        });
        chip.appendChild(rm);
      }
      mgrList.appendChild(chip);
    });
  }

  function renderVolunteerList() {
    const listEl = document.getElementById('volunteer-list');
    document.getElementById('vol-list-count').textContent = String(state.volunteers.length);
    listEl.innerHTML = '';

    if (state.volunteers.length === 0) {
      listEl.innerHTML = `<p class="help-text">No volunteers yet. Add one above, import CSV, or load demo data.</p>`;
      return;
    }

    state.volunteers.forEach((v) => {
      const revealed = state.revealedPhones.has(v.id);
      const card = document.createElement('div');
      card.className = 'entity-card';

      const head = document.createElement('div');
      head.className = 'entity-head';
      head.innerHTML = `
        <div>
          <div class="entity-title">${escapeHtml(v.name)}</div>
          <div class="entity-meta">
            Skills: ${escapeHtml((v.skills || []).join(', '))}<br/>
            Window: ${escapeHtml(v.availableFrom)}–${escapeHtml(v.availableTo)} (${escapeHtml(v.hoursPerDay)}h/day) &middot; Max ${escapeHtml(v.maxDistanceKm)} km<br/>
            Phone: <span class="phone-text">${escapeHtml(revealed ? v.phone : maskPhone(v.phone))}</span>
          </div>
        </div>
      `;

      const actions = document.createElement('div');
      actions.className = 'entity-actions';

      const btnPhone = document.createElement('button');
      btnPhone.type = 'button';
      btnPhone.className = 'btn btn-small btn-ghost';
      btnPhone.textContent = revealed ? 'Hide Phone' : 'Show Phone';
      btnPhone.addEventListener('click', () => {
        if (state.revealedPhones.has(v.id)) state.revealedPhones.delete(v.id);
        else state.revealedPhones.add(v.id);
        renderVolunteerList();
      });

      const btnEdit = document.createElement('button');
      btnEdit.type = 'button';
      btnEdit.className = 'btn btn-small btn-secondary';
      btnEdit.textContent = 'Edit';
      btnEdit.addEventListener('click', () => startEditVolunteer(v));

      const btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.className = 'btn btn-small btn-danger';
      btnDel.textContent = 'Delete';
      btnDel.addEventListener('click', () => {
        state.volunteers = state.volunteers.filter((item) => item.id !== v.id);
        saveState();
        if (state.allocation) runAllocation();
        else renderAll();
        showToast(`Removed volunteer ${v.name}.`);
      });

      actions.append(btnPhone, btnEdit, btnDel);
      card.append(head, actions);
      listEl.appendChild(card);
    });
  }

  function renderTaskList() {
    const listEl = document.getElementById('task-list');
    document.getElementById('task-list-count').textContent = String(state.tasks.length);
    listEl.innerHTML = '';

    if (state.tasks.length === 0) {
      listEl.innerHTML = `<p class="help-text">No tasks yet. Add one above, import CSV, or load demo data.</p>`;
      return;
    }

    state.tasks.forEach((t) => {
      const prio = Math.min(5, Math.max(1, Number(t.priority) || 1));
      const card = document.createElement('div');
      card.className = 'entity-card';
      card.innerHTML = `
        <div class="entity-head">
          <div>
            <div class="entity-title">${escapeHtml(t.title)} <span class="badge badge-p${prio}">P${prio}</span></div>
            <div class="entity-meta">
              Skill: ${escapeHtml(t.requiredSkill)} &middot; Need: ${escapeHtml(t.peopleNeeded)}<br/>
              Time: ${escapeHtml(t.startTime)}–${escapeHtml(t.endTime)} &middot; (${Number(t.lat).toFixed(4)}, ${Number(t.lng).toFixed(4)})
            </div>
          </div>
        </div>
      `;

      const actions = document.createElement('div');
      actions.className = 'entity-actions';

      const btnEdit = document.createElement('button');
      btnEdit.type = 'button';
      btnEdit.className = 'btn btn-small btn-secondary';
      btnEdit.textContent = 'Edit';
      btnEdit.addEventListener('click', () => startEditTask(t));

      const btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.className = 'btn btn-small btn-danger';
      btnDel.textContent = 'Delete';
      btnDel.addEventListener('click', () => {
        state.tasks = state.tasks.filter((item) => item.id !== t.id);
        saveState();
        if (state.allocation) runAllocation();
        else renderAll();
        showToast(`Removed task ${t.title}.`);
      });

      actions.append(btnEdit, btnDel);
      card.appendChild(actions);
      listEl.appendChild(card);
    });
  }

  function renderSimulationControls() {
    document.getElementById('weight-w1').value = String(state.weights.w1);
    document.getElementById('val-w1').textContent = Number(state.weights.w1).toFixed(1);
    document.getElementById('weight-w2').value = String(state.weights.w2);
    document.getElementById('val-w2').textContent = Number(state.weights.w2).toFixed(1);
    document.getElementById('weight-w3').value = String(state.weights.w3);
    document.getElementById('val-w3').textContent = Number(state.weights.w3).toFixed(1);
    document.getElementById('toggle-fairness').checked = Boolean(state.weights.fairness);

    const historyTotal = Object.values(state.priorCounts).reduce((s, n) => s + Number(n || 0), 0);
    const histSpan = document.getElementById('history-count');
    if (histSpan) histSpan.textContent = String(historyTotal);

    const restoreBtn = document.getElementById('btn-whatif-restore');
    if (restoreBtn) {
      restoreBtn.classList.toggle('hidden', !state.whatIfSnapshot);
    }
  }

  function applyThemeAndLang() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) themeBtn.textContent = state.theme === 'dark' ? 'Light' : 'Dark';

    const langBtn = document.getElementById('btn-lang-toggle');
    if (langBtn) langBtn.textContent = state.lang === 'ur' ? 'English' : 'Roman Urdu';

    const dict = I18N[state.lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  function renderAll() {
    applyThemeAndLang();
    renderSummaryBar();
    renderSkillsControls();
    renderVolunteerList();
    renderTaskList();
    renderSimulationControls();
    renderResults();
    renderMap();
  }

  // ---------- Form Handlers ----------

  function startEditVolunteer(v) {
    document.getElementById('vol-edit-id').value = v.id;
    document.getElementById('vol-name').value = v.name;
    document.getElementById('vol-phone').value = v.phone;
    document.getElementById('vol-lat').value = v.lat;
    document.getElementById('vol-lng').value = v.lng;
    document.getElementById('vol-from').value = v.availableFrom;
    document.getElementById('vol-to').value = v.availableTo;
    document.getElementById('vol-max-dist').value = v.maxDistanceKm;
    document.getElementById('vol-hours').value = v.hoursPerDay;
    state.selectedSkillsOrder = Array.isArray(v.skills) ? v.skills.slice() : [];
    document.getElementById('btn-vol-reset').classList.remove('hidden');
    document.getElementById('vol-form-heading').textContent = I18N[state.lang].editVolunteer;
    renderSkillsControls();
    switchTab('volunteers');
  }

  function resetVolunteerForm() {
    document.getElementById('volunteer-form').reset();
    document.getElementById('vol-edit-id').value = '';
    document.getElementById('vol-from').value = '08:00';
    document.getElementById('vol-to').value = '18:00';
    document.getElementById('vol-max-dist').value = '10';
    document.getElementById('vol-hours').value = '6';
    document.getElementById('vol-form-error').textContent = '';
    document.getElementById('btn-vol-reset').classList.add('hidden');
    document.getElementById('vol-form-heading').textContent = I18N[state.lang].addVolunteer;
    state.selectedSkillsOrder = ['First Aid'];
    renderSkillsControls();
  }

  function handleVolunteerSubmit(ev) {
    ev.preventDefault();
    const errEl = document.getElementById('vol-form-error');
    errEl.textContent = '';

    const editId = document.getElementById('vol-edit-id').value.trim();
    const name = document.getElementById('vol-name').value.trim();
    const phone = document.getElementById('vol-phone').value.trim();
    const lat = Number(document.getElementById('vol-lat').value);
    const lng = Number(document.getElementById('vol-lng').value);
    const availableFrom = document.getElementById('vol-from').value;
    const availableTo = document.getElementById('vol-to').value;
    const maxDistanceKm = Number(document.getElementById('vol-max-dist').value);
    const hoursPerDay = Number(document.getElementById('vol-hours').value);
    const skills = state.selectedSkillsOrder.slice();

    if (!name) {
      errEl.textContent = 'Please enter the volunteer name.';
      return;
    }
    if (!phone || phone.length < 7) {
      errEl.textContent = 'Please enter a valid phone number (at least 7 digits).';
      return;
    }
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) {
      errEl.textContent = 'Please provide valid Latitude (-90 to 90) and Longitude (-180 to 180).';
      return;
    }
    if (skills.length === 0) {
      errEl.textContent = 'Please select at least one skill.';
      return;
    }
    const fromMin = window.Allocator.parseTimeToMinutes(availableFrom);
    const toMin = window.Allocator.parseTimeToMinutes(availableTo);
    if (!Number.isFinite(fromMin) || !Number.isFinite(toMin) || fromMin >= toMin) {
      errEl.textContent = 'Availability end time must be after start time.';
      return;
    }
    if (!Number.isFinite(maxDistanceKm) || maxDistanceKm <= 0) {
      errEl.textContent = 'Max travel distance must be greater than 0 km.';
      return;
    }
    if (!Number.isFinite(hoursPerDay) || hoursPerDay <= 0 || hoursPerDay > 24) {
      errEl.textContent = 'Hours per day must be between 1 and 24.';
      return;
    }

    const record = {
      id: editId || uid('vol'),
      name,
      phone,
      lat,
      lng,
      skills,
      availableFrom,
      availableTo,
      maxDistanceKm,
      hoursPerDay
    };

    if (editId) {
      state.volunteers = state.volunteers.map((v) => (v.id === editId ? record : v));
      showToast(`Updated volunteer ${name}.`);
    } else {
      state.volunteers.unshift(record);
      showToast(`Added volunteer ${name}.`);
    }

    saveState();
    resetVolunteerForm();
    if (state.allocation) runAllocation();
    else renderAll();
  }

  function startEditTask(t) {
    document.getElementById('task-edit-id').value = t.id;
    document.getElementById('task-title').value = t.title;
    document.getElementById('task-lat').value = t.lat;
    document.getElementById('task-lng').value = t.lng;
    document.getElementById('task-skill').value = t.requiredSkill;
    document.getElementById('task-needed').value = t.peopleNeeded;
    document.getElementById('task-priority').value = String(t.priority);
    document.getElementById('task-start').value = t.startTime;
    document.getElementById('task-end').value = t.endTime;
    document.getElementById('btn-task-reset').classList.remove('hidden');
    document.getElementById('task-form-heading').textContent = I18N[state.lang].editTask;
    switchTab('tasks');
  }

  function resetTaskForm() {
    document.getElementById('task-form').reset();
    document.getElementById('task-edit-id').value = '';
    document.getElementById('task-needed').value = '2';
    document.getElementById('task-priority').value = '3';
    document.getElementById('task-start').value = '09:00';
    document.getElementById('task-end').value = '13:00';
    document.getElementById('task-form-error').textContent = '';
    document.getElementById('btn-task-reset').classList.add('hidden');
    document.getElementById('task-form-heading').textContent = I18N[state.lang].addTask;
  }

  function handleTaskSubmit(ev) {
    ev.preventDefault();
    const errEl = document.getElementById('task-form-error');
    errEl.textContent = '';

    const editId = document.getElementById('task-edit-id').value.trim();
    const title = document.getElementById('task-title').value.trim();
    const lat = Number(document.getElementById('task-lat').value);
    const lng = Number(document.getElementById('task-lng').value);
    const requiredSkill = document.getElementById('task-skill').value;
    const peopleNeeded = Math.floor(Number(document.getElementById('task-needed').value));
    const priority = Math.floor(Number(document.getElementById('task-priority').value));
    const startTime = document.getElementById('task-start').value;
    const endTime = document.getElementById('task-end').value;

    if (!title) {
      errEl.textContent = 'Please enter a task title.';
      return;
    }
    if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lng) || lng < -180 || lng > 180) {
      errEl.textContent = 'Please enter valid Latitude and Longitude.';
      return;
    }
    if (!Number.isFinite(peopleNeeded) || peopleNeeded < 1) {
      errEl.textContent = 'Volunteers needed must be at least 1.';
      return;
    }
    if (!Number.isFinite(priority) || priority < 1 || priority > 5) {
      errEl.textContent = 'Priority must be between 1 and 5.';
      return;
    }
    const startMin = window.Allocator.parseTimeToMinutes(startTime);
    const endMin = window.Allocator.parseTimeToMinutes(endTime);
    if (!Number.isFinite(startMin) || !Number.isFinite(endMin) || startMin >= endMin) {
      errEl.textContent = 'Task end time must be after start time.';
      return;
    }

    const record = {
      id: editId || uid('task'),
      title,
      lat,
      lng,
      requiredSkill,
      peopleNeeded,
      priority,
      startTime,
      endTime
    };

    if (editId) {
      state.tasks = state.tasks.map((t) => (t.id === editId ? record : t));
      showToast(`Updated task "${title}".`);
    } else {
      state.tasks.unshift(record);
      showToast(`Added task "${title}".`);
    }

    saveState();
    resetTaskForm();
    if (state.allocation) runAllocation();
    else renderAll();
  }

  // ---------- CSV Import / Export ----------

  function parseCsv(text) {
    const rows = [];
    let current = [];
    let cell = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        current.push(cell.trim());
        cell = '';
      } else if (ch === '\r' && next === '\n') {
        current.push(cell.trim());
        rows.push(current);
        current = [];
        cell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        current.push(cell.trim());
        rows.push(current);
        current = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
    if (cell.length > 0 || current.length > 0) {
      current.push(cell.trim());
      rows.push(current);
    }
    return rows.filter((r) => r.some((c) => c !== ''));
  }

  function csvCell(value) {
    let str = String(value ?? '');
    if (/^[=+\-@]/.test(str)) {
      str = `'${str}`;
    }
    return `"${str.replace(/"/g, '""')}"`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function importVolunteersCsv(text) {
    const rows = parseCsv(text);
    const statusEl = document.getElementById('vol-csv-status');
    if (rows.length < 2) {
      statusEl.textContent = 'CSV must contain a header row and at least one volunteer row.';
      return;
    }

    const headers = rows[0].map((h) => h.toLowerCase());
    const idx = (col) => headers.indexOf(col);
    const added = [];
    const errors = [];

    for (let r = 1; r < rows.length; r++) {
      const row = rows[r];
      const name = row[idx('name')] || '';
      const phone = row[idx('phone')] || '';
      const lat = Number(row[idx('lat')]);
      const lng = Number(row[idx('lng')]);
      const skillsRaw = row[idx('skills')] || '';
      const availableFrom = row[idx('availablefrom')] || '08:00';
      const availableTo = row[idx('availableto')] || '18:00';
      const maxDistanceKm = Number(row[idx('maxdistancekm')] || 10);
      const hoursPerDay = Number(row[idx('hoursperday')] || 6);

      const skills = skillsRaw
        .split(/[;|,]/)
        .map((s) => s.trim())
        .filter(Boolean);

      const fromM = window.Allocator.parseTimeToMinutes(availableFrom);
      const toM = window.Allocator.parseTimeToMinutes(availableTo);

      if (
        !name ||
        !phone ||
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        skills.length === 0 ||
        !Number.isFinite(fromM) ||
        !Number.isFinite(toM) ||
        fromM >= toM ||
        !Number.isFinite(maxDistanceKm) ||
        maxDistanceKm <= 0
      ) {
        errors.push(`Row ${r + 1}`);
        continue;
      }

      added.push({
        id: uid('vol'),
        name,
        phone,
        lat,
        lng,
        skills,
        availableFrom,
        availableTo,
        maxDistanceKm,
        hoursPerDay: Number.isFinite(hoursPerDay) && hoursPerDay > 0 ? hoursPerDay : 6
      });
    }

    state.volunteers = added.concat(state.volunteers);
    saveState();
    renderAll();
    fitMapToData();

    statusEl.textContent =
      errors.length > 0
        ? `Imported ${added.length} volunteer(s). Skipped ${errors.length} invalid row(s): ${errors.join(', ')}.`
        : `Successfully imported ${added.length} volunteer(s).`;
  }

  function importTasksCsv(text) {
    const rows = parseCsv(text);
    const statusEl = document.getElementById('task-csv-status');
    if (rows.length < 2) {
      statusEl.textContent = 'CSV must contain a header row and at least one task row.';
      return;
    }

    const headers = rows[0].map((h) => h.toLowerCase());
    const idx = (col) => headers.indexOf(col);
    const added = [];
    const errors = [];

    for (let r = 1; r < rows.length; r++) {
      const row = rows[r];
      const title = row[idx('title')] || '';
      const lat = Number(row[idx('lat')]);
      const lng = Number(row[idx('lng')]);
      const requiredSkill = row[idx('requiredskill')] || 'General Help';
      const peopleNeeded = Math.floor(Number(row[idx('peopleneeded')] || 1));
      const priority = Math.floor(Number(row[idx('priority')] || 3));
      const startTime = row[idx('starttime')] || '09:00';
      const endTime = row[idx('endtime')] || '13:00';

      const sM = window.Allocator.parseTimeToMinutes(startTime);
      const eM = window.Allocator.parseTimeToMinutes(endTime);

      if (
        !title ||
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        !Number.isFinite(peopleNeeded) ||
        peopleNeeded < 1 ||
        !Number.isFinite(priority) ||
        priority < 1 ||
        priority > 5 ||
        !Number.isFinite(sM) ||
        !Number.isFinite(eM) ||
        sM >= eM
      ) {
        errors.push(`Row ${r + 1}`);
        continue;
      }

      added.push({
        id: uid('task'),
        title,
        lat,
        lng,
        requiredSkill,
        peopleNeeded,
        priority,
        startTime,
        endTime
      });
    }

    state.tasks = added.concat(state.tasks);
    saveState();
    renderAll();
    fitMapToData();

    statusEl.textContent =
      errors.length > 0
        ? `Imported ${added.length} task(s). Skipped ${errors.length} invalid row(s): ${errors.join(', ')}.`
        : `Successfully imported ${added.length} task(s).`;
  }

  function exportAssignmentsCsv() {
    if (!state.allocation || state.allocation.assignments.length === 0) {
      showToast('No assignments to export.');
      return;
    }
    const volMap = new Map(state.volunteers.map((v) => [v.id, v]));
    const taskMap = new Map(state.tasks.map((t) => [t.id, t]));

    const lines = [
      ['VolunteerID', 'VolunteerName', 'TaskID', 'TaskTitle', 'RequiredSkill', 'Priority', 'DistanceKm', 'SkillMatch', 'Cost'].join(',')
    ];

    state.allocation.assignments.forEach((a) => {
      const v = volMap.get(a.volunteerId);
      const t = taskMap.get(a.taskId);
      if (!v || !t) return;
      lines.push(
        [
          csvCell(v.id),
          csvCell(v.name),
          csvCell(t.id),
          csvCell(t.title),
          csvCell(t.requiredSkill),
          csvCell(t.priority),
          csvCell(a.distanceKm.toFixed(2)),
          csvCell(a.skillMatch),
          csvCell(a.cost.toFixed(2))
        ].join(',')
      );
    });

    downloadFile('volunteer-assignments.csv', lines.join('\n'), 'text/csv;charset=utf-8;');
    showToast('Exported assignments CSV.');
  }

  // ---------- Tabs & Navigation ----------

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.getAttribute('data-tab') === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tabName}`);
    });
  }

  // ---------- Event Wiring ----------

  function bindEvents() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    // Mobile sheet expand toggle
    const sheetBtn = document.getElementById('btn-toggle-sheet');
    if (sheetBtn) {
      sheetBtn.addEventListener('click', () => {
        const workspace = document.querySelector('.workspace');
        const mapStage = document.querySelector('.map-stage');
        const expanded = sheetBtn.getAttribute('aria-expanded') === 'true';
        sheetBtn.setAttribute('aria-expanded', String(!expanded));
        mapStage.style.height = expanded ? '' : '24vh';
        const span = sheetBtn.querySelector('[data-i18n]');
        if (span) {
          span.setAttribute('data-i18n', expanded ? 'togglePanel' : 'collapsePanel');
          applyThemeAndLang();
        }
        if (map) setTimeout(() => map.invalidateSize(), 200);
        if (workspace) workspace.dataset.sheet = expanded ? 'collapsed' : 'expanded';
      });
    }

    // Header actions
    document.getElementById('btn-run-allocation').addEventListener('click', () => {
      runAllocation();
      switchTab('results');
    });

    const handleLoadDemo = () => {
      const demo = generateLahoreDemoData();
      state.volunteers = demo.volunteers;
      state.tasks = demo.tasks;
      state.priorCounts = {};
      state.whatIfSnapshot = null;
      saveState();
      runAllocation();
      fitMapToData();
      switchTab('results');
    };
    document.getElementById('btn-load-demo').addEventListener('click', handleLoadDemo);
    document.getElementById('btn-empty-demo').addEventListener('click', handleLoadDemo);

    document.getElementById('btn-lang-toggle').addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'ur' : 'en';
      saveState();
      renderAll();
    });

    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveState();
      applyThemeAndLang();
    });

    // Map layer toggles & pick-location cancel
    document.getElementById('layer-volunteers').addEventListener('change', (e) => {
      state.layers.volunteers = e.target.checked;
      renderMap();
    });
    document.getElementById('layer-tasks').addEventListener('change', (e) => {
      state.layers.tasks = e.target.checked;
      renderMap();
    });
    document.getElementById('layer-lines').addEventListener('change', (e) => {
      state.layers.lines = e.target.checked;
      renderMap();
    });
    document.getElementById('btn-cancel-pick').addEventListener('click', () => setPickMode(null));
    document.getElementById('btn-vol-pick-map').addEventListener('click', () => setPickMode('volunteer'));
    document.getElementById('btn-task-pick-map').addEventListener('click', () => setPickMode('task'));

    // Forms
    document.getElementById('volunteer-form').addEventListener('submit', handleVolunteerSubmit);
    document.getElementById('btn-vol-reset').addEventListener('click', resetVolunteerForm);
    document.getElementById('task-form').addEventListener('submit', handleTaskSubmit);
    document.getElementById('btn-task-reset').addEventListener('click', resetTaskForm);

    // Filters & Export
    document.getElementById('filter-search').addEventListener('input', renderAssignmentsTable);
    document.getElementById('filter-match').addEventListener('change', renderAssignmentsTable);
    document.getElementById('sort-assignments').addEventListener('change', renderAssignmentsTable);
    document.getElementById('btn-export-csv').addEventListener('click', exportAssignmentsCsv);
    document.getElementById('wa-contact-input').addEventListener('input', renderWhatsAppMessages);

    document.getElementById('btn-copy-all-wa').addEventListener('click', () => {
      if (!state.allocation || state.allocation.assignments.length === 0) {
        showToast('No messages to copy.');
        return;
      }
      const volMap = new Map(state.volunteers.map((v) => [v.id, v]));
      const taskMap = new Map(state.tasks.map((t) => [t.id, t]));
      const contact = document.getElementById('wa-contact-input').value.trim() || 'Relief Desk';
      const allMsgs = state.allocation.assignments
        .map((a) => {
          const v = volMap.get(a.volunteerId);
          const t = taskMap.get(a.taskId);
          return v && t ? formatWhatsAppMessage(v, t, a.distanceKm, contact) : '';
        })
        .filter(Boolean)
        .join('\n\n');
      copyText(allMsgs, 'Copied all WhatsApp dispatch messages.');
    });

    // CSV Templates & Imports
    document.getElementById('btn-vol-template').addEventListener('click', () => {
      const tpl = [
        'name,phone,lat,lng,skills,availableFrom,availableTo,maxDistanceKm,hoursPerDay',
        '"Ali Raza","+92 300 1234567",31.5102,74.3441,"First Aid;General Help",08:00,18:00,10,8',
        '"Ayesha Noor","+92 321 7654321",31.4697,74.2728,"Medical;First Aid",09:00,17:00,12,6'
      ].join('\n');
      downloadFile('volunteers-template.csv', tpl, 'text/csv;charset=utf-8;');
    });

    document.getElementById('btn-task-template').addEventListener('click', () => {
      const tpl = [
        'title,lat,lng,requiredSkill,peopleNeeded,priority,startTime,endTime',
        '"Johar Town Medical Camp",31.4697,74.2728,"First Aid",3,5,09:00,13:00',
        '"Model Town Supply Convoy",31.4805,74.3239,"Driving",2,4,10:00,14:00'
      ].join('\n');
      downloadFile('tasks-template.csv', tpl, 'text/csv;charset=utf-8;');
    });

    document.getElementById('csv-import-volunteers').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => importVolunteersCsv(String(reader.result || ''));
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('csv-import-tasks').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => importTasksCsv(String(reader.result || ''));
      reader.readAsText(file);
      e.target.value = '';
    });

    // Weights & Fairness
    ['w1', 'w2', 'w3'].forEach((key) => {
      const slider = document.getElementById(`weight-${key}`);
      slider.addEventListener('input', () => {
        state.weights[key] = Number(slider.value);
        document.getElementById(`val-${key}`).textContent = Number(slider.value).toFixed(1);
        saveState();
        if (state.allocation) runAllocation();
      });
    });

    document.getElementById('toggle-fairness').addEventListener('change', (e) => {
      state.weights.fairness = e.target.checked;
      saveState();
      if (state.allocation) runAllocation();
    });

    document.getElementById('btn-commit-round').addEventListener('click', () => {
      if (!state.allocation || state.allocation.assignments.length === 0) {
        showToast('Run an allocation first before recording shifts.');
        return;
      }
      state.allocation.assignments.forEach((a) => {
        state.priorCounts[a.volunteerId] = (state.priorCounts[a.volunteerId] || 0) + 1;
      });
      saveState();
      runAllocation();
      showToast('Recorded assigned shifts to volunteer fairness history.');
    });

    document.getElementById('btn-reset-history').addEventListener('click', () => {
      state.priorCounts = {};
      saveState();
      if (state.allocation) runAllocation();
      else renderSimulationControls();
      showToast('Cleared shift history.');
    });

    // What-If Simulation
    function ensureWhatIfSnapshot() {
      if (!state.whatIfSnapshot) {
        state.whatIfSnapshot = {
          volunteers: JSON.parse(JSON.stringify(state.volunteers)),
          tasks: JSON.parse(JSON.stringify(state.tasks))
        };
      }
    }

    document.getElementById('btn-whatif-urgent').addEventListener('click', () => {
      ensureWhatIfSnapshot();
      state.tasks.unshift({
        id: uid('whatif_task'),
        title: 'URGENT: Shahdara Embankment Medical Aid',
        area: 'Shahdara',
        lat: 31.616,
        lng: 74.289,
        requiredSkill: 'First Aid',
        peopleNeeded: 2,
        priority: 5,
        startTime: '09:00',
        endTime: '13:00'
      });
      saveState();
      runAllocation();
      switchTab('results');
      showToast('What-If: Added urgent P5 task in Shahdara and re-allocated.');
    });

    document.getElementById('btn-whatif-dropout').addEventListener('click', () => {
      if (state.volunteers.length === 0) {
        showToast('No volunteers to remove.');
        return;
      }
      ensureWhatIfSnapshot();
      const removeCount = Math.min(4, state.volunteers.length);
      state.volunteers = state.volunteers.slice(removeCount);
      saveState();
      runAllocation();
      switchTab('results');
      showToast(`What-If: Simulated ${removeCount} volunteers dropping out.`);
    });

    document.getElementById('btn-whatif-restore').addEventListener('click', () => {
      if (!state.whatIfSnapshot) return;
      state.volunteers = state.whatIfSnapshot.volunteers;
      state.tasks = state.whatIfSnapshot.tasks;
      state.whatIfSnapshot = null;
      saveState();
      runAllocation();
      showToast('Restored state prior to What-If simulation.');
    });

    // Editable Skills
    document.getElementById('btn-add-skill').addEventListener('click', () => {
      const input = document.getElementById('new-skill-input');
      const val = input.value.trim();
      if (!val) return;
      if (state.skills.some((s) => s.toLowerCase() === val.toLowerCase())) {
        showToast('Skill already exists.');
        return;
      }
      state.skills.push(val);
      input.value = '';
      saveState();
      renderSkillsControls();
      showToast(`Added skill "${val}".`);
    });

    // JSON Backup & Clear All
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const payload = JSON.stringify(
        {
          volunteers: state.volunteers,
          tasks: state.tasks,
          skills: state.skills,
          weights: state.weights,
          priorCounts: state.priorCounts
        },
        null,
        2
      );
      downloadFile('smart-volunteer-allocator-backup.json', payload, 'application/json');
      showToast('Exported JSON backup.');
    });

    document.getElementById('json-import-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          if (!Array.isArray(parsed.volunteers) || !Array.isArray(parsed.tasks)) {
            showToast('Invalid JSON backup: missing volunteers or tasks arrays.');
            return;
          }
          state.volunteers = parsed.volunteers;
          state.tasks = parsed.tasks;
          if (Array.isArray(parsed.skills) && parsed.skills.length) state.skills = parsed.skills;
          if (parsed.weights) state.weights = Object.assign({}, state.weights, parsed.weights);
          if (parsed.priorCounts) state.priorCounts = parsed.priorCounts;
          state.whatIfSnapshot = null;
          saveState();
          runAllocation();
          fitMapToData();
          showToast('JSON backup restored.');
        } catch (err) {
          showToast('Could not parse JSON file.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btn-clear-all').addEventListener('click', () => {
      if (!window.confirm('Clear all volunteers, tasks, and allocation results from this browser?')) {
        return;
      }
      state.volunteers = [];
      state.tasks = [];
      state.priorCounts = {};
      state.allocation = null;
      state.whatIfSnapshot = null;
      state.revealedPhones.clear();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (err) {
        console.warn('localStorage clear failed:', err);
      }
      renderAll();
      showToast('All browser data cleared.');
    });
  }

  // ---------- Bootstrap ----------

  function init() {
    loadState();
    initMap();
    bindEvents();
    renderAll();
    if (state.volunteers.length > 0 && state.tasks.length > 0) {
      runAllocation();
      fitMapToData();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
