# Task sorting: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-07.
Record: implemented-feature verification.

## Current check design

Trace `listTasks` from `src/backend/database.ts` through `GET
/api/tasks?sort=...&order=...`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
A comparator test must contain distinct values and any specifically supported edge
ordering. Testing an already sorted collection of equal values proves very little.

### Verification perspective 2
A no-mutation assertion is relevant only where the function promises to preserve
its input or the source is shared. Explain the ownership reason instead of testing
array language behavior for its own sake.

### Verification perspective 3
If ordering reaches SQL, inspect the allowed identifier mapping separately from
bound values. A user-selected label is not a trusted column expression even when
the rest of the query is parameterized.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
