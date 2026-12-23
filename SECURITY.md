# Security Policy

## Scope & Guarantees

- **Default Offline (`network:none`)**: `index.mjs` and `lib/core.mjs` make zero network requests and are verified by `scripts/verify-offline.mjs` (static scan + runtime `net-blackhole.mjs`).
- **Art. 19/78 Confidentiality Gate**: The optional `dsh-patent-fto/epo-ops` adapter hard-blocks external lookup requests for unfiled CN inventions without confidentiality review clearance and enforces a 3.5 GB/week traffic cap.
- **No Credential Storage (`credentials:none`)**: Core tools require no API keys; any opt-in transport credentials are owned exclusively by the caller.

## Reporting a Vulnerability

Do not open public issues for security vulnerabilities. Redact any proprietary technical disclosures or patent drafts before reporting privately to the maintainer.
