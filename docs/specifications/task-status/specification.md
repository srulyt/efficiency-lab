# Task status changes: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-12.
Record: implemented-feature specification.

## User outcome

Move a task between the established todo, in_progress, and completed states.

## Journey boundary

Change a task status through the existing control and inspect the saved task,
current filter, and dashboard.

## Current compatibility, 2026-12-10

Tasks.changeStatus sends only status. Status values are todo, in_progress,
completed; statusLabels supplies To do, In progress, Completed. A successful
mutation advances the shared revision.

Selecting the completed filter enables completed visibility. Selecting Open tasks
while completed is selected clears that status filter.

Source anchor: `src/frontend/Tasks.tsx`; backend symbol `updateTask`.

## Topic-specific analysis

### Specification perspective 1
The status domain has exactly three wire values: todo, in_progress, and completed.
Human-readable capitalization and spacing are display concerns and must not become
alternative accepted payload values.

### Specification perspective 2
Status changes can affect several projections at once: the visible filter subset,
in-progress and completed counts, and unfinished overdue interpretation. Those
effects should derive from the same saved task meaning.

### Specification perspective 3
A task leaving the current filtered view after a successful change is not evidence
that it was deleted. Feedback and focus handling need to preserve that distinction
without forcing every status into the selected subset.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
