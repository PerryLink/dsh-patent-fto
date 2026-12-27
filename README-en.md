# dsh-patent-fto

**Offline-first BYOD Patent & FTO assistant — keep inventions local, enforce Art. 19 confidentiality gates, and build preliminary feature matrices.**
*Offline-first BYOD Patent and FTO preliminary technical feature comparison matrix, CN 3-type patent routing, Art. 19 confidentiality gate, and examiner X/Y citation snowballing for DeepSeek Harness.*

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Apache-2.0 · Community plugin, unaffiliated with DeepSeek · [简体中文](README.md) | English
<!-- /automd:compat -->

> **Legal & Confidentiality Boundary**: Defaults to `network:none` and outputs a **Preliminary Technical Feature Comparison Matrix (Non-Legal-Opinion)** strictly from user-supplied offline patent batches (BYOD). It is **never a formal FTO legal opinion**. For unfiled inventions made in China, transmitting technical disclosures to external/overseas APIs before CNIPA confidentiality clearance risks violating PRC Patent Law Art. 19 & Art. 78.

```sh
dsh plugin --profile web add dsh-patent-fto
```

## Overview

`dsh-patent-fto` is an offline-first patent analysis and preliminary FTO comparison plugin for DeepSeek Harness. Import CSV/JSON batches exported from PatSnap, IncoPat, or Espacenet locally to get CN 3-type patent routing (Invention 20yr / Utility Model 10yr + Art. 66(2) evaluation report prompt / Design 15yr visual-only), literal vs. Doctrine of Equivalents risk flags, prosecution history estoppel & prior-user defense checklists, and examiner `X`/`Y` citation snowballing. An explicit opt-in `dsh-patent-fto/epo-ops` adapter is also provided with a 3.5 GB/week safety cap.

## Quick Start

### 1. Install the plugin

```sh
dsh plugin --profile web add dsh-patent-fto
```

### 2. Run the 60-second local verification

```sh
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```

Try a first prompt in chat: `Run patent_fto_preflight_check to verify confidentiality review status, then run patent_fto_analyze_byod on ./patents.csv to build a preliminary feature comparison matrix`.

## Core Capabilities

- **Art. 19/78 Pre-Flight Confidentiality Gate (`patent_fto_preflight_check`)**: Hard-blocks external lookup requests for unfiled CN inventions lacking confidentiality review clearance.
- **CN 3-Type Patent Routing**: Separates Invention (20yr), Utility Model (10yr + mandatory Art. 66(2) evaluation report check), and Design (15yr, `VISUAL_REVIEW_ONLY`).
- **Preliminary Technical Feature Matrix (`patent_fto_analyze_byod`)**: Parses JSON or PatSnap/IncoPat/Espacenet CSV, scores feature overlap, attaches literal/DOE notes, estoppel/prior-user checklists, and renders Markdown.
- **Examiner `X`/`Y` Citation Snowballing**: Extracts `X`/`Y` citations for iterative prior-art expansion.
- **Optional EPO OPS v3.2 Adapter (`dsh-patent-fto/epo-ops`)**: Opt-in subpath with sanitized keyword/IPC CQL builder, Art. 19 gate, and 3.5 GB/week quota guard.

## How It Works

1. Run `patent_fto_preflight_check` to confirm confidentiality review status.
2. Run `patent_fto_analyze_byod` on local patent exports and technical feature lists to generate the preliminary matrix and `X`/`Y` citation list.
3. Optionally import `dsh-patent-fto/epo-ops` with an explicit transport when external public lookup is permitted.

## Commands, Tools & UI

| Surface | Kind | Network | Purpose |
|---|---|---|---|
| `patent_fto_preflight_check` | Model tool | `network:none` | Enforce PRC Patent Law Art. 19/78 confidentiality gate |
| `patent_fto_analyze_byod` | Model tool | `network:none` | Build preliminary feature comparison matrix from offline JSON/CSV |
| `dsh-patent-fto/core` | ESM subpath export | `network:none` | Host-free core library |
| `dsh-patent-fto/epo-ops` | Opt-in subpath export | Explicit opt-in | EPO OPS v3.2 adapter with Art. 19 gate & 3.5 GB/wk cap |

## Configuration

Zero-config in default offline BYOD mode. See [docs/configuration.md](docs/configuration.md) for CSV columns, parameters, and EPO OPS adapter options.

## Security Boundaries, Permissions & Known Limitations

- **Default Offline (`network:none`)**: Verified on `index.mjs` and `lib/core.mjs` via `scripts/verify-offline.mjs` (static import scan + runtime `net-blackhole.mjs`). See [SECURITY.md](SECURITY.md) and [PRIVACY.md](PRIVACY.md).
- **No CNIPA Scraping**: Never scrapes CNIPA or `.gov.cn` portals.
- **Advisory Only**: Token-overlap screening is a preliminary engineering aid, not a substitute for patent counsel.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`.
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`.
- **Pure ESM**: Zero runtime dependencies; Linux, macOS, and Windows.

## Extensions & Advanced Usage

- Wire `createEpoOpsAdapter({ transport })` from `dsh-patent-fto/epo-ops` directly into `buildPreliminaryFtoMatrix` for quota-capped public patent retrieval.

## FAQ

**Why is offline BYOD the default mode?**
Sending unfiled invention descriptions to external APIs risks both trade-secret/novelty loss and PRC Patent Law Art. 19 confidentiality review violations.

## Ecosystem & Interoperability

Pairs with `dsh-research-core`, `dsh-doc-anchor`, and `dsh-mask`.

## Development & License

```sh
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```

Licensed under [Apache-2.0](LICENSE). See [CHANGELOG.md](CHANGELOG.md).
