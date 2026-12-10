# Task owner editing: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-02.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
An owner value persists after saving.

### AC-02
Clearing the form owner sends Unassigned; a direct empty or null API owner is invalid.

### AC-03
An omitted owner patch does not clear a prior value.

### AC-04
Owner text with punctuation renders literally.

### AC-05
An invalid owner shape is rejected before mutation.

## Fixture discrimination

Public operation: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Acceptance perspective 1
Save a clearly synthetic owner label, reload the task, and edit its title without
touching attribution. The original owner should remain unless the current product
contract explicitly says otherwise.

### Acceptance perspective 2
Perform the supported clearing action and compare it with a patch that entirely
omits owner. They should express distinct intent even if the UI uses an empty
input for one of them.

### Acceptance perspective 3
Use harmless punctuation and markup-looking text as display data. The check is
literal rendering and valid persistence, not execution of an exploit or contact
with any external identity service.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
