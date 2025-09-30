AllerMap India is a bioinformatics-driven, region-aware web platform that predicts possible protein allergens and maps reported allergens across Indian states. It is meant for students, researchers, and curious users to run fast in-silico screens on protein sequences, explore a curated allergen database, and view community-sourced allergen reports across India. This is an educational/research MVP, not a medical diagnostic tool.

Goals & value

Provide a fast computational screening that combines sequence alignment hits and an alignment-free ML score to flag potential allergens.

Visualize allergen reports geographically by Indian state/region with easy filtering.

Offer a searchable DB explorer of curated allergen entries and basic profile/report saving for users.

Deliver a clean, mobile-first frontend that is deployed and demonstrable.

Target users & use cases

Bioinformatics / CS students testing sequences.

Small-scale researchers or citizen scientists exploring allergen distribution.

Educators demonstrating sequence-to-insight pipelines.

Core features (summary)

Protein Allergen Prediction Tool (upload/paste FASTA → returns verdict + details).

Regional Allergens Map (interactive Leaflet map of state-level reports).

Database Explorer (search / sequence view).

User profiles (save predictions, submit reports).

Community contributions (submit and validate reports).

Non-goals (important)

This MVP will not replace clinical laboratory testing or regulatory processes.

No sensitive personal health data collection — keep reports focused on the allergen and location metadata only.

Data & baseline methods (for context)

Use curated allergen databases (AllergenOnline, COMPARE) for alignment checks.

Use an alignment-free ML baseline (AllerTOP/AllergenFP style) for a secondary signal.

Combine signals conservatively: show clear disclaimers and provenance for each flag.

Ethics & disclaimers

Include a visible disclaimer on pages that present predictions: “Computational predictions only — not medical advice. Validate in laboratory conditions.”

Avoid collecting personal health identifiers. Permit anonymous reporting. Add moderation for community submissions.

Deliverables expected from the project team

A deployed demo (frontend on Vercel).

GitHub repo with README describing architecture and how to run locally (mock mode allowed).

A short demo video (2–3 minutes) showing key flows: Predict → Result → Map.

A slide that documents data sources, methods, and ethical disclaimer.