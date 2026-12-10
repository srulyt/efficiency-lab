# Task deletion: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-11.
Record: implemented-feature specification.

## User outcome

Remove a selected task and reconcile the visible collection safely.

## Journey boundary

Invoke the existing task delete action, complete its confirmation behavior where
present, and observe task removal.

## Current compatibility, 2026-12-10

Tasks opens Confirmation, then DELETE receives HTTP 204. request in
src/frontend/api.ts returns undefined before JSON parsing. deleteTask records
deleted activity before removing the task.

The activity foreign key uses ON DELETE SET NULL, retaining its title snapshot.
The application does not implement undo.

Source anchor: `src/frontend/Tasks.tsx`; backend symbol `deleteTask`.

## Topic-specific analysis

### Specification perspective 1
Deletion removes the selected task identity, not merely the currently displayed
row position. A nondefault sort or a recently changed filter can alter positions
without changing which record the user chose.

### Specification perspective 2
A successful response has no representation to decode. The absence of a JSON body
is the intended HTTP 204 contract, not a malformed server result and not a reason
to synthesize an empty task object.

### Specification perspective 3
The feature does not define bulk deletion, project removal, retention guarantees,
or an undo service. Existing confirmation behavior should be preserved where
present without assuming a new modal or recovery policy.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
