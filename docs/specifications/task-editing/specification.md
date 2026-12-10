# Task editing: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-10.
Record: implemented-feature specification.

## User outcome

Change an existing task without losing fields the editor did not touch.

## Journey boundary

Open task-001, change a single field, submit, and confirm the saved object and
nearby list state.

## Current compatibility, 2026-12-10

The current full TaskForm sends all editable fields. The independent PATCH
contract remains partial: patchTaskSchema is strict and partial, and updateTask
merges accepted fields into the stored record.

updatedAt advances and an updated activity snapshot is written in the same
transaction. An empty patch is invalid; omission does not mean deletion.

Source anchor: `src/frontend/forms.tsx`; backend symbol `updateTask`.

## Topic-specific analysis

### Specification perspective 1
An editor draft is a proposal for one identified task. Selecting another task must
not make an old title or owner appear to belong to the newly selected record.
Keeping identity explicit matters even when both tasks have similar labels.

### Specification perspective 2
A partial editor can legitimately expose fewer controls than the persisted task
contains. Saving a title therefore preserves owner, due date, status, priority,
and any other omitted accepted field according to the existing contract.

### Specification perspective 3
A failed save preserves both useful draft input and the distinction from saved
data. Closing the editor or replacing the draft with the old object would erase
the user's attempted correction and conceal the failure context.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
