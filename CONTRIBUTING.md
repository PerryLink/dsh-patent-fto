# Contributing to dsh-patent-fto

1. Keep `index.mjs` and `lib/core.mjs` strictly offline (`network:none`) with zero external runtime dependencies.
2. Any optional external adapter (such as `lib/epo-ops.mjs`) must enforce `checkPreflightConfidentialityGate` before invoking network transport and must never be imported by the default offline entrypoint.
3. Use synthetic patent numbers (`CN9999*`, `EP9999*`, `US9998*`) in fixtures and tests.
4. Before opening a PR, run:

```sh
node scripts/verify-offline.mjs
node --test "test/*.test.mjs"
```
