# Task creation: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-09.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
A new task receives a stable server identifier.

### AC-02
A valid selected project remains associated after reload.

### AC-03
An invalid project reference is rejected rather than silently replaced.

### AC-04
An invalid task body does not create a partial record.

### AC-05
A new task can correctly remain outside a restrictive active filter.

## Fixture discrimination

Public operation: `POST /api/tasks`.

## Topic-specific analysis

### Acceptance perspective 1
Use two projects and submit a task under the second one. A fixture containing only
project-001 would fail to detect code that always chooses the first project
regardless of the form selection.

### Acceptance perspective 2
After a valid POST, compare the response identifier with a later GET collection
item. The task's label alone is insufficient because two tasks can legitimately
resemble each other and a stale row may already carry the same title.

### Acceptance perspective 3
For invalid input, inspect both the error presentation and collection membership.
A form that rejects visibly but has already inserted a partial record is not an
acceptable failure, even if a later retry creates a complete task.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
