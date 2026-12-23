# Configuration & Tool Reference (`dsh-patent-fto`)

Default BYOD mode requires no API keys and makes zero network requests (`network:none`).

## Tool 1: `patent_fto_preflight_check`

| Field | Type | Required | Description |
|---|---|---|---|
| `isUnfiledCnInvention` | `boolean` | Yes | True if the invention was made in China and not yet filed with CNIPA. |
| `confidentialityReviewCleared` | `boolean` | No | True only if CNIPA confidentiality review clearance has been obtained. |
| `requestedMode` | `'offline-byod' \| 'external-ops'` | No | Defaults to `'offline-byod'`. |

## Tool 2: `patent_fto_analyze_byod`

| Field | Type | Required | Description |
|---|---|---|---|
| `technicalFeatures` | `string[]` | Yes | Core technical features of the product/design under review. |
| `patents` | `PatentRecord[]` | Conditional | JSON patent records (provide `patents` or `csvText`). |
| `csvText` | `string` | Conditional | Raw CSV exported from PatSnap / IncoPat / Espacenet. |
| `productLaunchDate` | `string` | No | Optional planned launch date (`YYYY-MM-DD`). |

### Supported CSV Headers

- Publication number: `pubNo`, `公开(公告)号`, `Publication Number`
- Title: `title`, `标题`, `Title`
- Assignee: `assignee`, `申请人`, `Applicant`
- Legal status: `legalStatus`, `法律状态`, `Legal Status`
- Filing date: `filingDate`, `申请日`, `Filing Date`
- Independent claim: `independentClaim`, `主权项`, `Independent Claim`
- Examiner citations: `examinerCitations`, `审查员引证` (separated by `;` or `|`)

## Optional Subpath: `dsh-patent-fto/epo-ops`

`createEpoOpsAdapter({ transport, weeklyBytesUsed?, weeklyCapBytes? })`:
- Enforces `ART19_CONFIDENTIALITY_BLOCK` before calling `transport`.
- Caps weekly usage at `EPO_OPS_WEEKLY_CAP_BYTES` (`3.5 GB`, leaving `0.5 GB` margin below EPO OPS's `4 GB/week` free limit).
- Sanitizes queries via `buildSanitizedCqlQuery` (short public keywords + validated IPC codes only).
