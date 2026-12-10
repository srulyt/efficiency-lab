# Task search: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature verification.

## Current check design

Trace `listTasks` from `src/frontend/api.ts` through `GET /api/tasks?search=...`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
The fixture needs a positive match, a nonmatch, and a record excluded by an
independent filter. This small triangle reveals both matching and composition
without requiring a large dataset.

### Verification perspective 2
If search uses requests, inspect the handling of an older response after a newer
query. If it is entirely local, do not invent a network race test; inspect derived
collection behavior instead.

### Verification perspective 3
A negative-input test should distinguish literal data handling from a promised
substring policy. Bound parameters protect SQL structure, but wildcard
interpretation remains a separate current-contract question.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
