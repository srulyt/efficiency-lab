# Task deletion: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-11.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Deleting task-001 removes only that task.

### AC-02
A successful deletion does not attempt to parse JSON from an empty body.

### AC-03
A failed deletion leaves the row visible with feedback.

### AC-04
A delete action under a changed sort still targets the correct identifier.

### AC-05
Dashboard and activity presentation reconcile according to their existing data
ownership.

## Fixture discrimination

Public operation: `DELETE /api/tasks/:id`.

## Topic-specific analysis

### Acceptance perspective 1
Arrange at least two distinct tasks and delete the one that is not first in the
original insertion order. After the operation, confirm that exactly the selected
identity is absent and the contrasting task remains.

### Acceptance perspective 2
Observe a 204 through the real request helper. A successful server assertion alone
does not detect a caller that invokes response.json unconditionally and then
displays an error.

### Acceptance perspective 3
For rejection, retain the task row and make the action recoverable. If current
code uses optimistic removal, verify its restoration path by identifier rather
than assuming a fresh fetch will always succeed.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
