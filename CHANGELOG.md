# Changelog

## [Unreleased]

## 0.1.3 - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## 0.1.1 - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.
- Fix: drop `required: false` from optional tool parameters so the 0.4.0-alpha.1 JSON-Schema compiler accepts both tool definitions.

## 0.1.0 (2026-12-23)

- Initial offline-first BYOD release (`dsh-patent-fto`, `dsh-patent-fto/core`, and opt-in `dsh-patent-fto/epo-ops`).
- Added PRC Patent Law Art. 19/78 pre-flight confidentiality gate, CN 3-type patent routing (Invention/Utility Model/Design), Preliminary Technical Feature Comparison Matrix (non-legal-opinion), estoppel & prior-user checklists, examiner `X`/`Y` citation snowballing, and PatSnap/IncoPat/Espacenet CSV importer.
- Added opt-in EPO OPS v3.2 adapter with 3.5 GB/week quota guard, offline dual-gate verification, and Tier-1 bilingual documentation.
