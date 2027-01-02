# Pieces — Daily Agent Log

Each entry records one GitHub Actions run. Persistent state lives in progress.json; this log is a human-readable audit trail. A failed run is not counted as completed work.

## Day 1 — 2026-10-19

- **Run:** [#1](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/39204005606) (workflow_dispatch)
- **Item:** E01a 1.5L petrol four: announce it as "Building"
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 2 — 2026-10-20

- **Run:** [#2](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/39392935015) (schedule)
- **Item:** E01b 1.5L petrol four: draft the real-world figures
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "7721ee1f-78f9-49ff-8fbd-80a8e11d54cf",   "response": "I have completed roadmap item **E01b — 1.5L petrol four: draft the real-world figures**.\n\n### Summary of Changes\n1. **Draft figures added (`src/data/upcoming.js`)**: Updated the `i4s` entry in `UPCOMING` with real-world figures for a typical 1.5L petrol inline-4 engine (`done: 1`):\n   - `cylinders`: 4\n   - `bore`: 0.075 m (75 mm)\n   - `stroke`: 0.0847 m (84.7 mm)\n   - Calculated displacement: ~1.497 L (within ~0.2% of 1.5L name, well under the 5% threshold)\n   - `compression`: 10.5\n   - `redline`: 6500 RPM\n   - `firingOrder`: [1, 3, 4, 2]\n2. **Unit test added (`tests/roadmap.test.js`)**: Added test assertions to verify that draft properties are valid and displacement calculated from draft bore/stroke matc

---

## Day 3 — 2026-10-21

- **Run:** [#3](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/39569218843) (schedule)
- **Item:** E01c 1.5L petrol four: publish it in the atlas
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "6df10138-7403-43bc-b4fe-f01d213664ca",   "response": "Published the **1.5L Inline-4 (`i4s`)** engine into the atlas.\n\n### Summary of Changes\n1. **Engine Definition (`src/data/engines.js`)**: Added `i4s` entry to `ENGINES` using draft figures (75 mm bore, 84.7 mm stroke, 10.5 CR, 6500 RPM redline, `[1, 3, 4, 2]` firing order) with complete specs and real-world vehicle placement details (`where`).\n2. **Upcoming List (`src/data/upcoming.js`)**: Removed `i4s` entry from `UPCOMING` as it is now published.\n3. **Verification**:\n   - `node scripts/engine-report.mjs i4s`: 1.50 L | peak torque 91 Nm @ 3500 (BMEP 7.6 bar) | peak power 43 kW @ 5250 (29 kW/L) | peak cylinder pressure 38 bar.\n   - All 55 vitest unit tests (`npm test`) and Vite build (`npm run build`) pass clean

---

## Day 4 — 2026-10-22

- **Run:** [#4](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/39747986681) (schedule)
- **Item:** F01 Audit the audio at idle, road and power
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 5 — 2026-10-24

- **Run:** [#6](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/40076304366) (schedule)
- **Item:** F01 Audit the audio at idle, road and power
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 6 — 2026-10-26

- **Run:** [#8](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/40294325440) (schedule)
- **Item:** E02a 2.5L petrol four: announce it as "Building"
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 7 — 2026-10-28

- **Run:** [#10](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/40664743733) (schedule)
- **Item:** E02b 2.5L petrol four: draft the real-world figures
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "85746e00-f7e1-470d-ab13-8a63c1eb9657",   "response": "Updated `src/data/upcoming.js` for roadmap item **E02b**:\n- Set `done: 1` on entry `i4m` (`2.5L Inline-4 petrol`).\n- Added real-world draft specifications:\n  - `cylinders`: 4\n  - `bore`: 0.089 m (89 mm)\n  - `stroke`: 0.100 m (100 mm)\n  - `compression`: 10.5\n  - `redline`: 6500 rpm\n  - `firingOrder`: `[1, 3, 4, 2]`\n- Calculated displacement: ~2.488 L, matching the 2.5L designation within ~0.46% (well under the 5% threshold).\n- Verified with `npm test` and `npm run build`.",   "stats": {     "models": {       "gemini-3.6-flash": {         "api": {           "totalRequests": 11,           "totalErrors": 1,           "totalLatencyMs": 38288,           "errorsByType": {             "ApiError": 1           }      

---

## Day 8 — 2026-10-29

- **Run:** [#11](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/40851821681) (schedule)
- **Item:** F02 Check every part page for overflow and missing text
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** FAILED
- **Repair attempt:** failure
- **Work discarded:** tests/anatomy.test.js

---

## Day 9 — 2026-10-31

- **Run:** [#13](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/41188882651) (schedule)
- **Item:** F02 Check every part page for overflow and missing text
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 10 — 2026-11-01

- **Run:** [#14](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/41296823771) (schedule)
- **Item:** E02c 2.5L petrol four: publish it in the atlas
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "2c07c7fe-c713-4581-be84-8da623e49326",   "response": "### Summary of Changes\n\n1. **Published Engine `i4m` in `src/data/engines.js`**:\n   - Added full `i4m` engine definition for the 2.5L Inline-4 petrol engine using the specifications from the draft (`bore: 0.089m`, `stroke: 0.100m`, `compression: 10.5`, `redline: 6500`, `firingOrder: [1, 3, 4, 2]`).\n   - Added descriptive `where` field naming mid-size sedans, family crossovers, and daily drivers.\n   - Set physics parameters (`ratedTorque: 250`, `inertia: 0.27`, `idleRpm: 800`) to match real-world 2.5L naturally-aspirated performance metrics.\n\n2. **Updated `src/data/upcoming.js`**:\n   - Removed `i4m` from `UPCOMING` as it is now fully published in the main atlas catalog.\n\n### Verification Results\n\n- **`node s

---

## Day 11 — 2026-11-03

- **Run:** [#16](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/41621367977) (schedule)
- **Item:** E03a 1.5L turbo-diesel four: announce it as "Building"
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 12 — 2026-11-05

- **Run:** [#18](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/42012449651) (schedule)
- **Item:** F03 Show "Found in" for every engine in Compare
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** FAILED
- **Repair attempt:** failure
- **Work discarded:** src/views/compare.js, tests/ui.test.js

---

## Day 13 — 2026-11-06

- **Run:** [#19](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/42204325849) (schedule)
- **Item:** F03 Show "Found in" in Compare
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "3300676a-614b-4546-a127-9b4c8f75d008",   "response": "### Summary of Changes\n\n- **Added \"Found in\" row to Compare table (`src/views/compare.js`)**:\n  - Inserted `['Found in', (s) => s.where]` into the row definition list within `mountCompare()`.\n  - For each engine in the comparison table, this row displays the engine's `where` property describing where that engine design is commonly found (e.g., hatchback/sedan, SUV, sports car).\n\n### Reviewer Notes (Visual & Functional)\n- **Visual Inspection**: The new row appears cleanly as the top row in the `cmpTable` `<tbody>`, inheriting existing table styling (`.cmpTable th`, `.cmpTable td` with `vertical-align: top`).\n- **Automated Checks**: `npm test` (71/71 tests passing) and `npm run build` completed successfully. O

---

## Day 14 — 2026-11-07

- **Run:** [#20](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/42361429311) (schedule)
- **Item:** E03b 1.5L turbo-diesel four: draft the real figures
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 15 — 2026-11-08

- **Run:** [#21](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/42469837920) (schedule)
- **Item:** E03c 1.5L turbo-diesel four: publish in the atlas
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 16 — 2026-11-09

- **Run:** [#22](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/42607324924) (schedule)
- **Item:** P01a Rocker arm: catalogue and anatomy text
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 17 — 2026-11-10

- **Run:** [#23](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/42803266354) (schedule)
- **Item:** E04a 2.0L turbo-diesel four: announce as "Building"
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 18 — 2026-11-11

- **Run:** [#24](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/43005194118) (schedule)
- **Item:** E04b 2.0L turbo-diesel four: draft the real figures
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "a01c5779-7b91-40c9-afd2-f123bd8c6a3e",   "response": "Drafted real-world figures for the `d4m` 2.0L turbo-diesel four in `src/data/upcoming.js`:\n\n- Updated stage `done: 1` (\"Real-world figures drafted\").\n- Added `draft` spec with 4 cylinders, 0.081 m bore, 0.0955 m stroke (~1.97 L displacement, within 1.6% of nominal 2.0 L), compression ratio 16.5, redline 4800 RPM, and firing order `[1, 3, 4, 2]`.\n- Verified all tests (`npm test`) and build (`npm run build`) pass cleanly.",   "stats": {     "models": {       "gemini-3.6-flash": {         "api": {           "totalRequests": 9,           "totalErrors": 1,           "totalLatencyMs": 25085,           "errorsByType": {             "ApiError": 1           }         },         "tokens": {           "input": 28523,      

---

## Day 19 — 2026-11-12

- **Run:** [#25](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/43203847488) (schedule)
- **Item:** E04c 2.0L turbo-diesel four: publish in the atlas
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "361a034a-cc6a-44d1-8996-67ef347ba4c8",   "response": "Published the 2.0L turbo-diesel four (`d4m`) into the atlas:\n\n- **`src/data/engines.js`**: Added the `d4m` engine definition, applying draft specs (bore 0.081 m, stroke 0.0955 m, compression 16.5, redline 4800 RPM, firing order `[1, 3, 4, 2]`) with `ratedTorque` (375 N·m) and `inertia` (0.27 kg·m²) scaled by the ~0.894 displacement ratio against the 2.2L template engine. Added `where` text covering SUVs and pickups.\n- **`src/data/upcoming.js`**: Removed `d4m` from `UPCOMING` now that it is published in `ENGINES`.\n- **Validation**:\n  - `node scripts/engine-report.mjs d4m`: 1.97 L displacement, peak power 89 kW @ 3750 RPM (45 kW/L, within the 25–60 kW/L expected range), peak torque 264 N·m @ 3000 RPM.\n  - `npm tes

---

## Day 20 — 2026-11-13

- **Run:** [#26](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/43411710162) (schedule)
- **Item:** P02 Dipstick and oil filler cap
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 21 — 2026-11-14

- **Run:** [#27](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/43583258189) (schedule)
- **Item:** E05a 3.5L V6: announce as "Building"
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** Added the 3.5L V6 (`v6l`) engine entry to `UPCOMING` in `src/data/upcoming.js` as stage 0 ("Announced").  ### Summary of Changes - **`src/data/upcoming.js`**: Added `{ id: 'v6l', short: '3.5L V6', name: '3.5L V6', sub: 'large SUVs and minivans', done: 0 }`.  ### Verification - `npm test`: 89 tests passed across 4 test files (including roadmap and engine upcoming checks). - `npm run build`: Vite build completed successfully without errors.

---

## Day 22 — 2026-11-15

- **Run:** [#28](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/43704978494) (schedule)
- **Item:** E05b 3.5L V6: draft the real figures
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "bc713c89-c25a-44e2-bf41-d1862071a2a0",   "response": "### Summary of Changes\n\n- **`src/data/upcoming.js`**: Advanced `done` to `1` for entry `v6l` (\"3.5L V6\") and added draft specifications:\n  - `cylinders`: 6\n  - `bore`: 0.094 m (94.0 mm)\n  - `stroke`: 0.083 m (83.0 mm)\n  - `compression`: 10.8\n  - `redline`: 6600 rpm\n  - `firingOrder`: `[1, 6, 3, 5, 2, 4]`\n\n### Verification\n\n- Calculated displacement: ~3.456 L, within 1.26% of nominal 3.5L (< 5% threshold).\n- `npm test`: 89 tests passed across 4 test suites.\n- `npm run build`: Vite production build completed successfully.",   "stats": {     "models": {       "gemini-3.6-flash": {         "api": {           "totalRequests": 11,           "totalErrors": 1,           "totalLatencyMs": 18976,           "erro

---

## Day 23 — 2026-11-16

- **Run:** [#29](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/43852882150) (schedule)
- **Item:** E05c 3.5L V6: publish in the atlas
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 24 — 2026-11-17

- **Run:** [#30](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/44075832004) (schedule)
- **Item:** P03 Engine mounts
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 25 — 2026-11-18

- **Run:** [#31](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/44294573592) (schedule)
- **Item:** P04 Knock sensor
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 26 — 2026-11-19

- **Run:** [#32](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/44514450798) (schedule)
- **Item:** E06a 3.0L inline-six: announce as "Building"
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 27 — 2026-11-20

- **Run:** [#33](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/44725833165) (schedule)
- **Item:** E06b 3.0L inline-six: draft the real figures
- **Gemini:** success (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "e7591deb-ff13-44fd-8833-265f82c2d1f5",   "response": "I have completed roadmap item E06b by drafting the real-world figures for the 3.0L inline-six engine in `src/data/upcoming.js`.\n\n### Changes:\n- **`src/data/upcoming.js`**: \n    - Incremented `done` stage from `0` to `1` for the `i6` entry.\n    - Added a `draft` object with the following specifications:\n        - `cylinders`: 6\n        - `bore`: 0.084 m\n        - `stroke`: 0.090 m\n        - `compression`: 11\n        - `redline`: 7000 RPM\n        - `firingOrder`: [1, 5, 3, 6, 2, 4]\n    - The calculated displacement is approximately **2.9925L**, which is within 0.25% of the 3.0L target (well within the 5% tolerance).\n\n### Verification:\n- Ran `npm test`: All 98 tests passed.\n- Ran `npm run build`: Producti

---

## Day 28 — 2026-11-21

- **Run:** [#34](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/44896237966) (schedule)
- **Item:** E06c 3.0L inline-six: publish in the atlas
- **Gemini:** success (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "327134fb-63dd-4595-8ae3-62a3d6532105",   "response": "I have completed roadmap item E06c by publishing the 3.0L inline-six engine in the atlas.\n\n### Changes:\n- **`src/data/engines.js`**: Added the `i6` engine definition. \n    - Used the drafted values: 6 cylinders, 0.084m bore, 0.090m stroke, 11:1 compression, 7000 RPM redline, and `[1, 5, 3, 6, 2, 4]` firing order.\n    - Scaled `ratedTorque` to **300 Nm** and `inertia` to **0.36** based on the 1.5x displacement ratio relative to the 2.0L I4.\n    - Set `where` to describe its common use in premium sedans and executive cars.\n    - Used `Petrol · DOHC · 24 valves` for the subtitle, matching the project's naming convention.\n- **`src/data/upcoming.js`**: Removed the `i6` entry as it is now fully published.\n\n### Ver

---

## Day 29 — 2026-11-22

- **Run:** [#35](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/45014995576) (schedule)
- **Item:** P04b Crankshaft position sensor
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 30 — 2026-11-23

- **Run:** [#36](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/45171142990) (schedule)
- **Item:** P05 Variable valve timing actuator
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 31 — 2026-11-24

- **Run:** [#37](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/45403814619) (schedule)
- **Item:** P06 Timing cover
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 32 — 2026-11-25

- **Run:** [#38](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/45614029883) (schedule)
- **Item:** P06 Timing cover
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 33 — 2026-11-26

- **Run:** [#39](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/45816870071) (schedule)
- **Item:** P06b Crankshaft seal
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 34 — 2026-11-27

- **Run:** [#40](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/45994626847) (schedule)
- **Item:** P07 Expansion tank
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 35 — 2026-11-28

- **Run:** [#41](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/46140439461) (schedule)
- **Item:** P07b Coolant hoses
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 36 — 2026-11-29

- **Run:** [#42](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/46258676868) (schedule)
- **Item:** U01a Deep links: read the address
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 37 — 2026-11-30

- **Run:** [#43](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/46426885895) (schedule)
- **Item:** U01b Deep links: apply and write the address
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 38 — 2026-12-01

- **Run:** [#44](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/46741235525) (schedule)
- **Item:** U02 Keyboard shortcuts help
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 39 — 2026-12-03

- **Run:** [#45](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/47015506325) (schedule)
- **Item:** U04 Engine picker for ten engines
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 40 — 2026-12-04

- **Run:** [#46](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/47263718516) (schedule)
- **Item:** U05 Loading state
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 41 — 2026-12-05

- **Run:** [#47](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/47515849648) (schedule)
- **Item:** U08 Search highlights parts in 3D
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 42 — 2026-12-06

- **Run:** [#48](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/47644949332) (schedule)
- **Item:** U08 Search highlights parts in 3D
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 43 — 2026-12-07

- **Run:** [#49](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/47825656774) (schedule)
- **Item:** U03a Dark theme: colour tokens
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 44 — 2026-12-09

- **Run:** [#51](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/48346973541) (schedule)
- **Item:** U03b Dark theme: toggle button
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 45 — 2026-12-10

- **Run:** [#52](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/48609953772) (schedule)
- **Item:** U06a Performance mode: decide
- **Gemini:** success (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "cf10ea96-b9fb-4a95-8795-da7f3eb13ca6",   "response": "I have implemented the performance mode decision logic as requested.\n\n### Changes:\n- **`src/ui/perf.js`**: Added a pure function `pickQuality(frameTimesMs)` that calculates the median of an array of frame times. It returns `\"low\"` if the median is greater than 24 ms, and `\"high\"` otherwise. It also gracefully handles empty arrays by defaulting to `\"high\"`.\n- **`tests/perf.test.js`**: Added unit tests for `pickQuality` covering:\n    - Normal cases for high and low quality.\n    - Correct median calculation for both even and odd length arrays.\n    - Unsorted input arrays.\n    - Empty input arrays.\n\n### Verification:\n- Ran `npm test tests/perf.test.js` (6/6 tests passed).\n- Ran full `npm test` (120/120 t

---

## Day 46 — 2026-12-11

- **Run:** [#53](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/48856207436) (schedule)
- **Item:** U06b Performance mode: apply
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 47 — 2026-12-12

- **Run:** [#54](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/49006768700) (schedule)
- **Item:** U07a Phone: part page as a bottom sheet
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "2a4c2d1b-3bbd-4e0f-9c81-41f6d54347ee",   "response": "### Summary of Changes\n\n- **`src/style.css`**: Updated `@media (max-width: 860px)` styling for `.inspector` to render as a fixed bottom sheet anchored to the bottom of the screen (`position: fixed; bottom: 0; left: 0; right: 0; z-index: 30;`).\n- Added rounded top corners (`border-radius: 18px 18px 0 0`), restricted maximum height to 60% of viewport height (`max-height: 60vh`), and enabled vertical scrolling inside (`overflow-y: auto`).\n- Added a visual drag-handle bar indicator using `.inspector::before` centered at the top of the sheet.\n\n### Verification\n- Executed `npm test` (120/120 unit tests passed).\n- Executed `npm run build` (production build completed successfully with zero errors).",   "stats": {     

---

## Day 48 — 2026-12-13

- **Run:** [#55](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/49139582149) (schedule)
- **Item:** U07b Phone: sheet open/close
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 49 — 2026-12-14

- **Run:** [#56](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/49365877432) (schedule)
- **Item:** U09a Export: capture function
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 50 — 2026-12-15

- **Run:** [#57](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/49667726675) (schedule)
- **Item:** U09b Export: button
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "197950da-b8ce-445c-b72b-1bd0ccdcf208",   "response": "### Summary of Changes\n\n- **`src/main.js`**:\n  - Added an `<button class=\"ghost\" id=\"exportBtn\" title=\"Export image of the engine\">Export image</button>` button to the viewport toolbar header.\n  - Added a click event handler for `#exportBtn` that calls `stage.capture()` to obtain the canvas PNG data URL and triggers a file download named `<engine_id>.png` (e.g. `i4.png`).\n\n### Verification & Reviewer Notes\n- Ran `npm test` (120/120 tests passed).\n- Ran `npm run build` (build completed cleanly).\n- **Visual check**: Clicking \"Export image\" in the toolbar initiates a browser download of the current 3D viewport canvas frame saved as `<engine_id>.png`.",   "stats": {     "models": {       "gemini-3.6-flash

---

## Day 51 — 2026-12-16

- **Run:** [#58](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/49815682331) (schedule)
- **Item:** U10a Accessibility: labels
- **Gemini:** success (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "2ef307d3-1b20-416a-8b5e-c8eb76b1071d",   "response": "I have completed the task of improving accessibility labels and adding a regression test.\n\n### Summary of Changes\n\n#### `src/main.js`\n- Added `aria-label` to several previously unlabeled or implicitly labeled inputs and buttons:\n    - **Throttle slider**: Added `aria-label=\"Throttle\"`.\n    - **Load slider**: Added `aria-label=\"Engine load\"`.\n    - **Ignition/Injection advance slider**: Added `aria-label=\"Ignition advance\"`.\n    - **Camera \"3/4\" button**: Added `aria-label=\"Isometric view\"` to clarify the icon-like text.\n- Verified that other icon-only buttons (like the Play/Pause and Close buttons) already possessed appropriate `aria-label` attributes.\n\n#### `tests/a11y.test.js`\n- Created a new 

---

## Day 52 — 2026-12-17

- **Run:** [#59](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/50021162908) (schedule)
- **Item:** U10b Accessibility: focus ring
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 53 — 2026-12-18

- **Run:** [#60](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/50265274482) (schedule)
- **Item:** C01a Glossary data
- **Gemini:** success (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "6c5a59e1-c6fb-41dc-b97c-7e28cffa264a",   "response": "I have completed the roadmap item **C01a — Glossary data**.\n\n### Summary of Changes\n\n#### `src/data/glossary.js`\n- Created a new data file exporting a `GLOSSARY` array.\n- Included 20 entries covering fundamental engine terms: BMEP, TDC, BDC, Compression Ratio, Firing Order, Knock, Bore, Stroke, Displacement, Torque, Horsepower, RPM, Camshaft, Crankshaft, Valve Clearance, Stoichiometric Ratio, Turbocharger, Intercooler, Volumetric Efficiency, and Redline.\n- All descriptions are written in plain language suitable for non-experts and range from 115 to 191 characters.\n\n#### `tests/glossary.test.js`\n- Created a new test file using `vitest`.\n- Added tests to ensure:\n    - At least 20 entries exist.\n    - All te

---

## Day 54 — 2026-12-19

- **Run:** [#61](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/50468149783) (schedule)
- **Item:** C01b Glossary view
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 55 — 2026-12-20

- **Run:** [#62](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/50605985824) (schedule)
- **Item:** C01c Glossary tab
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 56 — 2026-12-21

- **Run:** [#63](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/50778922127) (schedule)
- **Item:** C02a Quiz questions
- **Gemini:** success (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "da940420-f603-4761-8638-50b4e4c2d80c",   "response": "I have completed the roadmap item **C02a — Quiz questions**.\n\n### Summary of Changes\n\n#### `src/data/quiz.js`\n- Created a new data file exporting a `QUIZ` array.\n- Included 20 multiple-choice questions covering a wide range of engine components, from structural parts like the **Engine block** to specialized systems like **Ignition** and **Cooling**.\n- Each entry follows the required schema: `{q, options[4], answer, partName, why}`.\n- Questions are written in plain language, focusing on the function and importance of each part for a non-expert audience.\n\n#### `tests/quiz-data.test.js`\n- Created a new test file using `vitest` to ensure the integrity of the quiz data.\n- The tests verify that:\n    - There are

---

## Day 57 — 2026-12-22

- **Run:** [#64](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/51028209200) (schedule)
- **Item:** C02b Quiz uses the new questions
- **Gemini:** success (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** I have completed the roadmap item **C02b — Quiz uses the new questions**.  ### Summary of Changes  #### `src/quiz.js` - Replaced the hardcoded `QUESTIONS` array with an import of the `QUIZ` data from `src/data/quiz.js`. - Refactored the `setupQuiz` function and its internal helpers (`renderQuestion`, `finish`, and the click event listener) to use the new data structure:     - `item.question` → `item.q`     - `item.answers` → `item.options`     - `item.correct` → `item.answer`     - `item.explanation` → `item.why` - Ensured that all references to the quiz length and indexing now point to the imported `QUIZ` array.  ### Verification Results - **Tests:** `npm test` passed with 132 tests across 9 files. - **Build:** `npm run build` completed successfully. - **Visuals:** The quiz now features 2

---

## Day 58 — 2026-12-23

- **Run:** [#65](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/51301189776) (schedule)
- **Item:** C03a Symptom data
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 59 — 2026-12-24

- **Run:** [#66](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/51560987406) (schedule)
- **Item:** C03b Symptom finder view
- **Gemini:** failure (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 60 — 2026-12-25

- **Run:** [#67](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/51767816225) (schedule)
- **Item:** C03b Symptom finder view
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 61 — 2026-12-26

- **Run:** [#68](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/51929383086) (schedule)
- **Item:** C04 Spark tour
- **Gemini:** success (fallback model) (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 62 — 2026-12-27

- **Run:** [#69](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/52091565361) (schedule)
- **Item:** C05 Per-engine note
- **Gemini:** failure (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 63 — 2026-12-28

- **Run:** [#70](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/52281619529) (schedule)
- **Item:** C06 Learn tab: how to read the atlas
- **Gemini:** success (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "7ea0295d-49ca-41ef-aab4-f65d0d6b267e",   "response": "Added a \"How to read this atlas\" card to the top of the Learn page (`src/views/learn.js`). This card provides a brief orientation for new users, explaining the color-coding system and the purpose of the Anatomy and Engine tabs.\n\n- **Visuals:** Used the existing `.card` and `.k` classes for a consistent look.\n- **Data:** Used dynamic colors from the `SYSTEMS` catalog to ensure the color dots match the actual engine systems.\n- **Verification:** `npm test` and `npm run build` both pass.\n\nA reviewer should check that the card's spacing looks correct above the \"One cycle\" lab on a variety of screen sizes.\n\n```javascript\n// Example of the added card structure:\n<article class=\"card\" style=\"margin-bottom: 32p

---

## Day 64 — 2026-12-29

- **Run:** [#71](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/52503208025) (schedule)
- **Item:** Q01 Split the JavaScript bundle
- **Gemini:** success (fallback model) (gemini-3.5-flash-lite)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 65 — 2026-12-30

- **Run:** [#72](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/52731043681) (schedule)
- **Item:** Q02 Unit tests for UI logic
- **Gemini:** success (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped
- **Summary:** {   "session_id": "69828ea2-321a-429c-a11f-60d3618d58b1",   "response": "Added unit tests for pure UI helpers in `tests/ui.test.js`.\n\n### What changed\n- Added `tests/ui.test.js` covering:\n  - **Tachometer (`src/ui/tach.js`)**: `tachMarkup` scale calculation (`redline`), redzone/tick attributes, accessibility attributes, and `tachUpdate` needle rotation/RPM formatting/clamping.\n  - **Callout placement (`src/ui/callout.js`)**: `createCallout` configuration, left/right host side positioning, leader line coordinates calculation, boundary clamping, and hover tag positioning/toggling.\n  - **Stroke helpers (`src/ui/charts.js`)**: Crank angle stroke calculation (`strokeAt`), wrapping over 720°, negative angles, and `STROKES` definitions.\n  - **URL Hash formatting (`src/ui/hash.js`)**: `writ

---

## Day 66 — 2026-12-31

- **Run:** [#73](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/52948134549) (schedule)
- **Item:** none 
- **Gemini:** skipped (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 67 — 2027-01-01

- **Run:** [#74](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/53128157000) (schedule)
- **Item:** none 
- **Gemini:** skipped (gemini-3.6-flash)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

## Day 68 — 2027-01-02

- **Run:** [#75](https://github.com/GigaChad-Suryansh/Pieces/actions/runs/53282320859) (schedule)
- **Item:** none 
- **Gemini:** skipped (gemini-3-flash-preview)
- **Independent verification (roadmap + tests + build):** passed
- **Repair attempt:** skipped

---

