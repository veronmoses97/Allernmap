You are building only the frontend of AllerMap India. Follow the instructions below precisely. The frontend must be React + Tailwind (TypeScript) compatible, mobile-first, accessible, and implement the flows described. No backend is required to be present — the frontend must be able to run in mock/demo mode if needed.

App start & primary navigation

On load, the app opens the Home page (public).

A top NavBar is visible on every page with: Logo (left), links: Home, Features, About, Map, DB Explorer, and Login / Sign Up on the right.

Clicking Login or Sign Up opens the corresponding authentication page/modal. After successful login/signup, the user must be redirected back to the Home Dashboard (see Dashboard below).

Authentication flow (frontend responsibilities)

Build UI for Login and Sign Up (email + password). For the MVP, these can use mocked authentication (localStorage) if backend is absent. Show a clear message: “Using mock auth — connect backend to persist accounts.”

After a successful sign-in, show the user avatar in NavBar and “My Profile” dropdown with Dashboard and Logout.

Home & Dashboard behavior

The Home page and Home Dashboard are conceptually the same route. On first visit (not logged in) Home shows public marketing + CTAs. After login it becomes the Home Dashboard (same route) that has personalized elements: saved predictions, quick links, and the features overview.

Dashboard layout:

A hero / short project description at top (3-step visual: Upload → Predict → Explore Map).

A features grid showing cards for: Allergen Predictor, Regional Map, Database Explorer, Community. Each card includes a short description and a large CTA button “Open” or “Go to [feature]”.

Clicking any feature button MUST navigate to that feature page (single-click). No intermediate pages unless required (no pop-ups that block navigation).

Predict page flow (detailed)

Route: /predict. UI actions:

Input: text area that accepts FASTA or raw sequence. Show a small parser extracting FASTA header and sequence length in the UI.

Optional meta fields: Title (optional), Source organism (select), Region (dropdown), Anonymous checkbox.

Submit button labeled “Analyze sequence”. While submitting show spinner and disable the form.

On submit: call POST /api/predict (or mock). The server returns { jobId, status: "queued" }. Frontend must poll GET /api/predict/{jobId} until status becomes completed. Poll interval: 2s default (configurable). Show clear job status on-page: Queued → Running → Completed with animated status indicators.

When completed display: verdict badge (safe/potential/unknown), ML score, BLAST hits table (id, name, identity, coverage, source, link), explanatory text, and action buttons: Save to profile, Report to map, Download JSON. If user is not logged in grey-out Save & Report and show tooltip CTA to login.

Map page flow (detailed)

Route: /map. Use Leaflet as mapping engine. The map must:

Load markers/reports from /api/reports or mock fixture.

Provide filters: Food / Environmental, Region (state), Date range, Allergen family.

Clustering enabled for many markers; clicking cluster zooms in.

Marker popup shows: allergen name, state, date, optional source link, upvote/validate buttons (optimistic UI; require login).

Allow adding a report via a modal form (lat/lon via map click or state dropdown). Validate required fields.

DB Explorer behavior

Route: /db. Search by name/organism/sequence fragment. Results list with pagination. Entry detail view must show FASTA sequence in a monospace block and a button “Analyze this sequence” that prefills the Predict form.

Profile & community

/profile shows saved predictions and submitted reports (mock persistence allowed).

/community shows feed of reports and short comments (local mock ok). Provide upvote UI.

Navigation & accessibility details

Keyboard navigable (tab-order), semantic HTML, aria attributes on major controls, contrast meeting WCAG AA.

Provide reduced-motion preference respect — if user sets reduced-motion, all animations must be disabled or reduced.

Mock mode & fixtures

Provide a mock mode toggle (dev-only). Supply fixtures: predict-job.json, blast-hits.json, reports.json, allergens_page.json. The UI must behave identically between real backend and mock mode.

Testing & acceptance criteria

Provide unit tests for key components (SequenceViewer, PredictionCard, MapWrapper).

Acceptance: demo shows full Predict → Result → Save (mock) flow, Map populates from fixtures and Add Report works in mock mode, Dashboard links navigate correctly, Login/Signup flow returns home dashboard.

Deliverables (what to hand over)

GitHub repo with README (how to run in mock mode).

Storybook or component examples.

Deployed frontend URL (Vercel) showing mock/demo flows.

Short demo video (2–3 minutes) showing Login → Dashboard → Predict flow and Map interactions.