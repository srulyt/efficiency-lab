# Task project filtering: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-05.
Record: implemented-feature specification.

## User outcome

Limit visible tasks by a stable project relationship rather than a mutable label.

## Journey boundary

Select project-001, inspect its tasks, rename the project, and clear the
selection.

## Current compatibility, 2026-12-10

Tasks stores projectId separately from its label and sends it as a query
parameter. Every project, including archived ones, appears in the task filter with
an archived suffix where applicable.

The database predicate compares the task's projectId. Project rename does not
require updating filter identity or task records.

Source anchor: `src/frontend/Tasks.tsx`; backend symbol `listTasks`.

## Topic-specific analysis

### Specification perspective 1
Project filtering follows the task's project identifier, not the current spelling
of a label. A rename can change visible option text without changing which tasks
belong to the selected group.

### Specification perspective 2
A project option disappearing from an active-only selector does not prove its
tasks were deleted. Archived-project visibility must follow the existing policy
discovered at the current source boundary.

### Specification perspective 3
The control selects a subset and does not transfer tasks between projects.
Reassignment would be a distinct edit interaction with persistence consequences.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
