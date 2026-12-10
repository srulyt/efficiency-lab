# Task status filtering: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature verification.

## Current check design

Trace `taskQuerySchema` from `src/frontend/Tasks.tsx` through `GET
/api/tasks?status=...`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
A useful predicate test contains one task per status and at least one second
condition. It should assert membership, not merely the selected option's displayed
label.

### Verification perspective 2
Observe request behavior only where current source uses remote filtering. A local
filter can be tested without inventing undocumented query parameters on GET
/api/tasks.

### Verification perspective 3
Any test involving showCompleted must state the discovered precedence. If the
requirement leaves it ambiguous, preserve the existing behavior and record the
uncertainty instead of changing it incidentally.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
