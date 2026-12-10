# Task priority filtering: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-06.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
The selected priority excludes a contrasting fixture.

### AC-02
Clearing priority keeps search and other filters intact.

### AC-03
An edited priority can move a task outside the visible subset.

### AC-04
A priority display label does not become an unvalidated query fragment.

### AC-05
No matches retains the filter controls needed for recovery.

## Fixture discrimination

Public operation: `GET /api/tasks?priority=...`.

## Topic-specific analysis

### Acceptance perspective 1
Choose an actual declared priority with another priority present in the same
project and status. This isolates the priority predicate rather than letting a
different condition explain the result.

### Acceptance perspective 2
Clear priority after composing several conditions. The expected broadened subset
must still satisfy project, status, and search, proving that the control resets
only its own part of view state.

### Acceptance perspective 3
Change a visible task's priority through the editor, not through the filter. It
may leave the subset, but the filter selection itself should remain intact and no
extra task should be changed.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
