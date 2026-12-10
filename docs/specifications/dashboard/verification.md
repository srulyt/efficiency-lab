# Dashboard statistics: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-08.
Record: implemented-feature verification.

## Current check design

Trace `dashboard` from `src/frontend/Dashboard.tsx` through `GET /api/dashboard`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
Assert the top-level field locations and meanings. A test that reads through an
invented dashboard wrapper could normalize the wrong contract into apparent
success.

### Verification perspective 2
For aggregates, use a row-by-row expected-membership table. This reveals double
counting, accidental inner joins, and status/date disagreements more clearly than
a single total assertion.

### Verification perspective 3
After a task mutation, inspect the dashboard's actual refresh ownership. Do not
assume the task editor owns summary state or add duplicate requests before tracing
the existing flow.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
