# Task status changes: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-12.
Record: implemented-feature verification.

## Current check design

Trace `updateTask` from `src/frontend/Tasks.tsx` through `PATCH /api/tasks/:id`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
Exercise all three supported values with an isolated task and assert their exact
persisted spelling. A single successful transition would not expose one
unsupported control option.

### Verification perspective 2
An invalid-status patch should leave other supplied fields unchanged. This catches
a validator placed after partial mutation or a persistence layer accepting
arbitrary strings.

### Verification perspective 3
The interaction check uses an active filter and follows feedback after the task
leaves the subset. Its evidence should identify the filter state so a reviewer can
distinguish correct absence from a lost record.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
