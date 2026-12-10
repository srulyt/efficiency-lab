# Task editing: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-10.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Plan perspective 1
The modeled sequence first proved a one-field PATCH against a task populated with
contrasting optional values. That made accidental replacement observable before
the React draft lifecycle was adjusted.

### Plan perspective 2
The next slice followed editor initialization, user changes, pending submit, and
response reconciliation. It did not globalize all draft fields merely to share one
update callback, because draft lifetime belongs to the selected interaction.

### Plan perspective 3
The handoff included a nondefault sort so that a successful edit could move the
row. This forced action targeting and draft ownership to rely on task identity
rather than a remembered list position.

## Historical risk inventory

- A stale response can overwrite a later edit.
- A broad object spread can transmit UI-only properties.
- A sorted list can target a different task after an optimistic reorder.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
