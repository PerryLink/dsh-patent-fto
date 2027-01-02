<div align="center">

# dsh-patent-fto

**Offline-first BYOD Patent & FTO preliminary screening plugin for DSH: Art. 19 confidentiality gate, China 3-type patent routing, technical feature comparison matrix, and examiner X/Y citation snowballing**

> Built for Digital Staff Hub (DSH) `0.3.x / 0.4.x` · Node `^24.22.3 || >=26.13.1` · Cordis ID `dsh-patent-fto`

[简体中文](README.md) · **English** · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

## Key Features

- **Art. 19 confidentiality review gate**: `patent_fto_preflight_check` checks unfiled CN invention status and clearance, blocking external lookups and routing to `offline-byod` when unapproved.
- **Offline BYOD patent batch analysis**: `patent_fto_analyze_byod` parses locally exported PatSnap, IncoPat, or Espacenet CSV/JSON batches so disclosures never leave your machine.
- **CN 3-type routing & feature matrix**: Routes invention, utility model, and design patents into a preliminary literal/equivalence feature comparison matrix with examiner X/Y citation leads.
- **Optional guarded EPO OPS subpath**: `dsh-patent-fto/epo-ops` enforces `ART19_CONFIDENTIALITY_BLOCK`, a `3.5 GB/week` cap, and sanitized CQL queries.

## Quick Start

Install the plugin into your DSH profile:

```bash
dsh plugin --profile <name> add dsh-patent-fto
```

In a DSH session, run `patent_fto_preflight_check` first, then pass your `technicalFeatures` and local patent CSV/JSON data to `patent_fto_analyze_byod`.

## Tool Reference

| Tool | Boundary | Description |
| :--- | :--- | :--- |
| `patent_fto_preflight_check` | Local read-only | Evaluates unfiled CN invention and confidentiality review status to enforce `offline-byod` vs. `external-ops` |
| `patent_fto_analyze_byod` | Local read-only | Parses local patent JSON or CSV exports to generate preliminary feature matrices and examiner X/Y citation leads |

## Configuration

Default BYOD mode is zero-configuration (`config: {}` in `cordis.patch.yml`), requiring no API keys and making zero network calls. See [docs/configuration.md](docs/configuration.md) for tool parameters, supported CSV headers, and optional `dsh-patent-fto/epo-ops` adapter options.

## Security & Isolation

- **Default `network:none` & `credentials:none`**: Core BYOD screening runs strictly offline without uploading proprietary technical disclosures.
- **Mandatory confidentiality gate**: Both preflight checks and the optional `epo-ops` adapter enforce Art. 19 blocking before external requests.
- **Not legal advice**: Outputs are preliminary internal engineering screening aids only and do **not** constitute a formal FTO legal opinion.

## Documentation & License

- Tool schemas & CSV headers: [docs/configuration.md](docs/configuration.md)
- Market copy: [docs/MARKET-en.md](docs/MARKET-en.md) · [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Screenshot storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: [LICENSE](LICENSE)
