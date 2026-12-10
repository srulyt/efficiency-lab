# Error and recovery states: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-11.
Record: implemented-feature verification.

## Current check design

Trace `createApp` from `src/backend/app.ts` through `Error boundary after /api
routes`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
Separate thrown network errors from HTTP error responses and invalid success
bodies where the existing harness supports each. They can require different caller
paths even though the visible action is the same.

### Verification perspective 2
For every rejected write used as evidence, pair feedback with an unchanged-state
assertion. This catches operations that report failure only after a partial
mutation.

### Verification perspective 3
Inspect public error text for internal detail without copying sensitive host data
into a review. A receipt can state that safe translation was checked and identify
the boundary without reproducing a local path.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
