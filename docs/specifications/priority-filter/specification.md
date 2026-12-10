# Task priority filtering: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-06.
Record: implemented-feature specification.

## User outcome

Display the chosen priority subset without changing task priorities.

## Journey boundary

Choose an allowed priority, combine it with project and status filters, then clear
only priority.

## Current compatibility, 2026-12-10

The priority query is checked against low, medium, high. A local priority filter
handler changes only its selection; it does not call the task mutation helper.

Clear filters is explicitly a reset-all view action. Selecting the empty priority
option clears only priority; these are different affordances.

Source anchor: `src/frontend/Tasks.tsx`; backend symbol `listTasks`.

## Topic-specific analysis

### Specification perspective 1
The priority filter narrows tasks using existing priority values. It neither
calculates a new score nor reprioritizes records, and it does not introduce
multiple-priority selection unless already specified.

### Specification perspective 2
Its value is distinct from a priority editor draft even when the same option list
is reused. Changing a read condition must not dispatch the task mutation handler.

### Specification perspective 3
No-match feedback retains enough context to change the filter. An empty subset is
expected when a project, status, search phrase, and priority have no common
member.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
