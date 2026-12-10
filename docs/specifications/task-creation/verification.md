# Task creation: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-09.
Record: implemented-feature verification.

## Current check design

Trace `createTask` from `src/frontend/forms.tsx` through `POST /api/tasks`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
A creation contract test should assert {task}, a stable returned identifier, and
the intended project relationship. Read the new record through GET /api/tasks
rather than inspecting only a private database helper.

### Verification perspective 2
An invalid-project case proves more than an HTTP failure when it also establishes
that no partial task was stored. Keep the fixture isolated so that a stable
identifier or count comparison is not affected by another test.

### Verification perspective 3
A filtered-view journey should explain whether the saved task satisfies the
current predicate. If it does not, verify honest success feedback without
requiring the row to appear. That observation protects both creation and filter
semantics.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
