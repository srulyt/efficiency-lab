# Dashboard statistics: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-08.
Record: implemented-feature specification.

## User outcome

Summarize task state without changing the meaning of the underlying records.

## Journey boundary

Open the dashboard, inspect the raw statistics response, change a task, and
compare the affected summaries.

## Current compatibility, 2026-12-10

GET /api/dashboard directly returns total, inProgress, completed, overdue,
byProject, recentActivity. byProject includes zero-task and archived projects
through a left join.

The summary ignores task-list filters. recentActivity is limited to ten entries
ordered by createdAt descending and sequence descending.

Source anchor: `src/frontend/Dashboard.tsx`; backend symbol `dashboard`.

## Topic-specific analysis

### Specification perspective 1
The dashboard is a projection with a raw response object. Its fields are total,
inProgress, completed, overdue, byProject, and recentActivity; it is not a task
item and does not inherit {task} or a new {dashboard} wrapper.

### Specification perspective 2
Counts need a coherent interpretation of task status and due date. A completed
task with an old due date is not unfinished overdue work under the established
rule.

### Specification perspective 3
A failed summary request is not a valid zero. Showing zeros without distinguishing
failure would make unavailable evidence look like an empty workspace.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
