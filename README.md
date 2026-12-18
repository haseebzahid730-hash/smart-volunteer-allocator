# Smart Volunteer Allocator

A zero-backend, privacy-first web application for disaster relief and community event coordinators (designed for rapid dispatch across Pakistani cities such as Lahore) to match volunteers to urgent tasks fairly and efficiently.

## Problem & Solution

**Problem:** During floods, smog emergencies, earthquakes, or large community drives, coordinators often match volunteers manually over WhatsApp. This causes overloaded areas, neglected neighborhoods, mismatched skills, and excessive travel distances.

**Solution:** Smart Volunteer Allocator lets coordinators register or import volunteers and tasks, visualize them on an interactive OpenStreetMap view, and run an optimal mathematical assignment in one click. It explains why any volunteer is unassigned or why a task remains unfilled (with recruitment suggestions), compares against Greedy and Random baselines, supports manual overrides and "What-If" simulations, and generates ready-to-send Roman Urdu / English WhatsApp dispatch messages.

## How the Algorithm Works (`allocator.js`)

1. **Slot Expansion:** Each task requiring `peopleNeeded` volunteers is expanded into individual demand slots.
2. **Hard Constraints:** A `(volunteer, slot)` pair is feasible only if:
   - The volunteer has the task's `requiredSkill` (tasks requiring `General Help` accept any volunteer).
   - The volunteer's `availableFrom–availableTo` window covers the task's `startTime–endTime`, and task duration fits within `hoursPerDay`.
   - The great-circle Haversine distance is within `volunteer.maxDistanceKm`.
3. **Cost Formula:** For every feasible pair:
   ```text
   cost = distanceKm * w1 + skillPenalty * w2 - priority * w3 (+ fairnessPenalty if enabled)
   ```
   - `skillPenalty` is `0` if the required skill is the volunteer's primary (first) skill or `General Help`, and `1` if it is a secondary skill.
   - Higher priority tasks (1–5) reduce cost so urgent needs win contested volunteers.
   - Default weights (`w1 = 1`, `w2 = 2`, `w3 = 3`) are adjustable via sliders.
4. **Why Hungarian (Kuhn-Munkres)?** Greedy nearest-first matching often makes locally short trips that force another volunteer into a very long trip or leave a task stranded. The Hungarian algorithm pads rectangular matrices with dummy rows/columns, assigns a huge penalty to infeasible pairs (which are dropped post-solve), and finds the globally minimum-cost assignment across all volunteers and slots simultaneously.
5. **Baselines:** Every run also computes **Greedy nearest-first** and **Seeded Random feasible** assignments so coordinators can verify coverage, average distance, fairness (`σ`), and runtime side by side.

## Running Locally

No build step or dependencies required.

```bash
cd smart-volunteer-allocator
npx serve .
```

Then open the printed URL (typically `http://localhost:3000`) in your browser. To run the pure algorithm test suite, open `tests.html` (e.g. `http://localhost:3000/tests.html`).

## Importing Data

- **CSV Import:** In the **Volunteers** or **Tasks** tab, click **Download Template** to get a pre-formatted CSV file, fill in your rows, and upload via the CSV file picker. Invalid rows are skipped with row numbers reported cleanly.
  - Volunteer skills can be separated with semicolons (`"First Aid;Rescue"`). The first skill is treated as primary.
- **JSON Backup:** Use **Tune & Data → Export JSON / Import JSON** to save or restore your full workspace state.
- **Demo Mode:** Click **Load Demo Data** for an instant 40-volunteer, 12-task Lahore relief scenario.

## Deploying to Vercel

### Option A: Vercel CLI
```bash
npm i -g vercel
cd smart-volunteer-allocator
vercel --prod
```

### Option B: GitHub Integration
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Leave Framework Preset as **Other** and Build Command empty (static site).
4. Click **Deploy**.

## Privacy & Limitations

- **Local-only storage:** All volunteer names, phone numbers, and locations stay in your browser (`localStorage`). No data is transmitted to any external server (only OpenStreetMap map tiles and Leaflet assets from unpkg CDN are requested by the browser).
- **Phone masking:** Volunteer phone numbers are masked in the UI by default.
- **Limitations:**
  - Travel distance uses straight-line Haversine distance rather than live road routing.
  - Single-coordinator browser storage (`localStorage`) is not synced across multiple devices in real time.
  - Each volunteer is assigned at most one task slot per allocation pass.

## Future Ideas

- **Supabase Backend:** Real-time multi-coordinator sync, volunteer self-registration portals, and role-based access control.
- **WhatsApp / SMS Integration:** One-click dispatch and two-way volunteer confirmation via WhatsApp Business API or local SMS gateways.
- **Live Location & Road Routing:** Optional live volunteer GPS check-ins and OSRM road travel-time estimates during floods/road closures.
