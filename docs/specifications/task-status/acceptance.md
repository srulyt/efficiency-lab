# Task status changes: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-12.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Each declared status persists unchanged on the wire.

### AC-02
A near-miss status spelling is rejected.

### AC-03
A changed task may leave the current status filter correctly.

### AC-04
Completed tasks do not remain in unfinished overdue totals.

### AC-05
A failed status update must not leave the UI claiming a saved transition.

## Fixture discrimination

Public operation: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Acceptance perspective 1
Start with task-001 in todo, then move it to in_progress and read it again. The
exact wire value matters because a display label can look correct while breaking a
downstream predicate.

### Acceptance perspective 2
Place an old due date on a task and complete it. The contrast asks whether
unfinished overdue work excludes that task; it is not a request to redefine the
due-date storage format.

### Acceptance perspective 3
Attempt a near-miss status such as an unsupported spelling using a direct API
request. Shared TypeScript types do not protect the server from arbitrary JSON, so
rejection requires a runtime boundary.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
