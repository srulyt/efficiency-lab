# Task status filtering: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-04.
Record: implemented-feature specification.

## User outcome

Show the selected status subset while preserving other active collection controls.

## Journey boundary

Choose a declared status filter, combine it with search, edit a matching task, and
clear the filter.

## Current compatibility, 2026-12-10

Tasks sends the status query value to taskQuerySchema and listTasks. The API
accepts only the three declared statuses; it does not mutate tasks during
filtering.

showCompleted=false adds status != completed. Direct API callers can request a
contradictory combination and receive an empty subset; the browser avoids that
combination through its control handlers.

Source anchor: `src/frontend/Tasks.tsx`; backend symbol `taskQuerySchema`.

## Topic-specific analysis

### Specification perspective 1
A status filter selects a view of tasks; it does not perform status transitions.
The selected wire value corresponds to the same closed domain used by the task
editor and backend validator.

### Specification perspective 2
The interaction with showCompleted requires the current product rule. An explicit
completed-status filter and a completed-visibility preference can express
competing view intent, and this record does not resolve that conflict by
assumption.

### Specification perspective 3
Clearing status changes only that condition. Search, project, priority, and active
order remain meaningful independent selections unless the current product
specifies a dedicated reset-all action.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
