# Task editing: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-10.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Changing a title retains the prior owner.

### AC-02
Clearing an optional field follows explicit schema semantics.

### AC-03
An invalid status rejects the entire patch.

### AC-04
Switching between tasks does not carry one task's draft into another.

### AC-05
A failed save keeps the editor open with correct input.

## Fixture discrimination

Public operation: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Acceptance perspective 1
Give task-001 a nonempty owner and due date, then change only its title. Compare
the untouched values after a later read. An initially empty fixture cannot expose
a patch that wrongly resets optional fields.

### Acceptance perspective 2
Use two tasks with visibly different drafts and switch between them through the
supported interaction. The acceptance question is whether each editor presents the
correct task state, not whether a particular internal state hook was recreated.

### Acceptance perspective 3
Reject a patch containing an invalid status alongside a valid title. The valid
field must not persist by itself. This contrast distinguishes whole-request
validation from an implementation that mutates fields one at a time.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
