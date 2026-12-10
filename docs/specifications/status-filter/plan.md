# Task status filtering: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `GET /api/tasks?status=...`.

## Topic-specific analysis

### Plan perspective 1
The modeled delivery first used fixtures in all three statuses to establish
membership. A second condition was added only after that basic predicate was
observable.

### Plan perspective 2
The next slice moved a task out of the selected status through the normal editor.
This made correct disappearance and feedback part of acceptance instead of
patching around it with a filter reset.

### Plan perspective 3
Preference precedence was documented as an explicit discovery point. The plan did
not choose a new showCompleted policy merely because one implementation path was
easier.

## Historical risk inventory

- A combined predicate can accidentally use OR where AND is intended.
- A preference can silently override an explicit filter.
- A count label can describe all tasks while appearing to describe visible rows.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
