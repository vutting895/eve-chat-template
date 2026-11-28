# Batch 1 Verification Record — VOOM AI Chat

- Verification timestamp: 2026-11-29 (UTC date; GitHub Actions run 46190379847 completed at 2026-11-28T21:12:45Z)
- Repository: `vutting895/eve-chat-template`
- Branch: `security/hardening-2026-11-27`
- Source revision: `bcddc97b125060801a3981a2958b35b922bedfad`
- Environment: GitHub Actions hosted runner, Node.js 22, pnpm 10.12.4
- Result: PASS for security validation unit tests and TypeScript typecheck.

## Verification scope and evidence

- Dependency installation with `pnpm install --frozen-lockfile`: passed.
- Security validation suite: 5 passed, 0 failed.
- Typecheck: `pnpm typecheck` passed (`next typegen` and `tsgo --noEmit`).
- Scope: chat event shape and size, event-batch count and aggregate size, session-state size, event index validation, and Unicode-aware message length.
- Source review: server actions call `requireViewer()` before mutation and pass the authenticated viewer ID to database operations.
- Excluded: end-to-end browser login, live database authorization tests, Vercel deployment verification, production changes.
- CodeScene: PR check was queued at the time of this record; not counted as passed.

## File identity and checksums

The checksum column uses Git's SHA-1 blob object ID (not SHA-256); file sizes are bytes.

| Path | Git blob SHA-1 | Size (bytes) |
| `.github/workflows/chat-security-ci.yml` | `0da25d0dac32943b9aeb86aeb53beb8ad6c07ba8` | 806 |
| `lib/chat/action-validation.ts` | `f34d3c76f7e04cb382efa0b2d8e7d8fc60a9ac23` | 2321 |
| `lib/chat/limits.ts` | `5607840a552a028f52762a4b1c9923aea2f0bfd9` | 553 |
| `package.json` | `bb3d0a9aba0f120404e32181a0fd272800c64c70` | 1977 |
| `tests/chat-security-validation.test.ts` | `06b8c03baeaded5ac272f0ad9270c6cdff72baff` | 2232 |
| `tsconfig.json` | `ee3ea8c83f15c4f8015c55e52ac3c80a7c1284c8` | 814 |

## Revalidation rule

Revalidate only when a listed file's blob ID changes, the branch source revision changes in a way that affects the verification scope, or the CI/toolchain changes. This record does not authorize merge or deployment.
