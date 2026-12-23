# Architecture (`dsh-patent-fto`)

`dsh-patent-fto` separates its strictly offline BYOD core from any optional external lookup adapter:

- **`lib/core.mjs` (`dsh-patent-fto/core`)**: Pure ESM, zero runtime dependencies, zero network imports. Implements PRC Patent Law Art. 19/78 pre-flight confidentiality gating, CN 3-type patent routing (Invention / Utility Model + Art. 66(2) evaluation report prompt / Design visual-only), PatSnap/IncoPat/Espacenet CSV parsing, Preliminary Technical Feature Comparison Matrix (non-legal-opinion), estoppel & prior-user checklists, and examiner `X`/`Y` citation snowballing.
- **`index.mjs` (`dsh-patent-fto`)**: Thin Cordis plugin registering `patent_fto_preflight_check` and `patent_fto_analyze_byod`.
- **`lib/epo-ops.mjs` (`dsh-patent-fto/epo-ops`)**: Explicit opt-in adapter that enforces Art. 19 gating, sanitized CQL query building, and a 3.5 GB/week traffic cap before calling a caller-supplied `transport`.
- **Verification Gate**: `scripts/verify-offline.mjs` + `scripts/net-blackhole.mjs` proves `index.mjs` and `lib/core.mjs` remain strictly `network:none`.
