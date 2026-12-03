# TRAVELMATE — Nuit de l'Info 2026 (Getlink « Mission sous la Manche »)
Universal offline-first travel companion (React + TypeScript + Vite, React Router `HashRouter`, IndexedDB, Service Worker, Web App Manifest, Lucide). Signature feature: the **35-minute Time Capsule**. FR/EN, light/dark/auto theme, no backend, no API keys.

## Install & run
    npm install
    npm run dev          # development (the Service Worker is only registered in production builds)
    npm run build        # tsc --noEmit + vite build -> dist/
    npm run preview      # serve dist/ on http://localhost:4173 (localhost counts as a secure context)

## Two levels of offline
1. **Data**: journeys, capsule, fragments, predictions, game progress and history are stored in IndexedDB (`src/database/db.ts`); language/theme in localStorage.
2. **Application**: `public/sw.js` precaches the shell, JS/CSS bundles, icons, manifest and an offline fallback (`offline.html`) at install, versioned cache `travelmate-v1` (old versions are deleted on activate). Navigations are network-first with cached `index.html` fallback; assets are cache-first. Routes use hash URLs, so every route is served by the cached shell.

## Offline acceptance test (manual)
1. `npm run build && npm run preview`, open http://localhost:4173 once online; wait a second for the SW (DevTools → Application → Service Workers / Cache Storage `travelmate-v1`).
2. Create a journey, then a capsule contribution, then **Seal**.
3. DevTools → Network → **Offline**. Reload; navigate Journey / Activities / Capsule.
4. Solve an activity (Detective, Riddles, Memory) → fragment; reload again → data still there.
5. Back online → status returns to "connected". (The pulse also reacts to real `online`/`offline` events; demo steps are labelled "simulated".)

## Install the PWA
Chrome/Edge: install icon in the address bar or the **Install** button in the nav (when offered). Mobile: "Add to Home screen".

## Competition demo (3–5 min)
Create journey → check readiness → capsule contribution → Seal → **Mon voyage** demo panel: *Start simulation*, then Next through the six events (unstable connection, Remous sous la Manche, tunnel/dark mode, British Control → EN, Back to France → FR, Family Break → activities). Previous / Restart / Reset are available. Earn the 3 fragments in Activities, **End journey**, open the capsule, see History.

## Architecture
`src/context` (state + persistence + events), `components`, `pages`, `features/activities`, `features/time-capsule`, `database`, `hooks`, `services` (SW registration), `translations`, `styles`, `types`, `utils`.
The capsule lives on one device; separate devices are not synchronised (JSON export/import only).
