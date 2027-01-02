# Patent & FTO Assistant (`dsh-patent-fto`)

> **Offline-first BYOD · Art. 19 confidentiality gate · Feature comparison matrix & X/Y citation snowballing**

`dsh-patent-fto` provides an offline-first preliminary patent and Freedom-to-Operate (FTO) technical feature comparison workflow for DeepSeek Harness (DSH). Import your own PatSnap, IncoPat, or Espacenet CSV/JSON patent batches locally to run Art. 19 confidentiality preflight checks, China 3-type patent routing, literal/equivalence feature matrices, and examiner X/Y citation snowballing without sending proprietary disclosures off-machine.

## What It Solves

- **Confidentiality leakage on unfiled inventions**: `patent_fto_preflight_check` enforces an Art. 19 confidentiality review gate before any external lookup is permitted.
- **Unstructured early FTO screening**: `patent_fto_analyze_byod` maps product technical features against independent claims, applies China 3-type patent routing, and surfaces examiner X/Y citations.
- **Controlled optional external adapter**: The optional `dsh-patent-fto/epo-ops` subpath enforces `ART19_CONFIDENTIALITY_BLOCK`, a `3.5 GB/week` hard cap, and sanitized CQL query building.

## Key Capabilities (2 Tools + Optional Subpath)

1. `patent_fto_preflight_check` (local read-only): Evaluates unfiled CN invention status and confidentiality review clearance to determine permitted mode (`offline-byod` vs. `external-ops`).
2. `patent_fto_analyze_byod` (local read-only): Parses user-supplied JSON `patents` or exported `csvText` to generate preliminary feature comparison matrices and X/Y citation leads.
3. `dsh-patent-fto/epo-ops` (optional subpath): Developer-facing guarded EPO OPS adapter.

## Security & Legal Boundary

- **Default `network:none` & `credentials:none`**: Default BYOD mode requires no API keys and makes zero network requests.
- **Not legal advice**: Outputs are preliminary internal engineering/research screening aids only and do **not** constitute a formal FTO legal opinion or patent attorney clearance.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

See [configuration.md](configuration.md) for full tool schemas and supported CSV headers.
