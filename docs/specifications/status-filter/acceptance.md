# Task status filtering: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Selecting in_progress excludes todo-only fixtures.

### AC-02
Clearing the status filter retains search and project selections.

### AC-03
A task moved out of the selected status disappears predictably.

### AC-04
A completed-visibility preference interacts according to current product rules.

### AC-05
A missing match differs from a request failure.

## Fixture discrimination

Public operation: `GET /api/tasks?status=...`.

## Topic-specific analysis

### Acceptance perspective 1
Select in_progress with todo and completed contrasts present. A fixture containing
only in-progress tasks cannot show whether the filter actually does anything.

### Acceptance perspective 2
With search and project selections already active, clear only status. Observe both
remaining conditions as well as the newly included status categories.

### Acceptance perspective 3
Change a matching task to another declared status and verify saved identity
through a later read. Its disappearance from the view is expected membership
behavior, not a deletion assertion.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
