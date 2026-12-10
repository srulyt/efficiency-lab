# Task priority editing: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-01.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Every declared priority round-trips through persistence.

### AC-02
An arbitrary priority string is rejected.

### AC-03
Editing another field retains the saved priority.

### AC-04
A priority filter continues to compare the domain value rather than badge text.

### AC-05
A priority-sensitive sort reconciles after a saved change.

## Fixture discrimination

Public operation: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Acceptance perspective 1
Choose two actual domain priorities with different established ranks. Save each
through the task contract and verify both wire value and readable display without
asserting an invented label vocabulary.

### Acceptance perspective 2
Edit only a task title after setting its priority. This regression protects
omission semantics and catches an editor that resets a priority select to its
first option.

### Acceptance perspective 3
Use a priority filter while changing a task to a contrasting priority. Correct
disappearance and retained task identity should be explained together rather than
treating filter membership as persistence.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
