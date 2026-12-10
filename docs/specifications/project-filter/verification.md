# Task project filtering: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-05.
Record: implemented-feature verification.

## Current check design

Trace `listTasks` from `src/frontend/Tasks.tsx` through `GET
/api/tasks?projectId=...`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
A single-project fixture is insufficient because both label and identifier
implementations can appear correct. Use two identities and a rename contrast to
discriminate them.

### Verification perspective 2
Where a filter is stored locally, inspect its initialization and reset behavior
after the project collection refreshes. The selected identity should not be
replaced by an option's current array index.

### Verification perspective 3
An archival-related assertion must name the view under examination. Active
choices, existing task labels, and dashboard groupings can legitimately have
different visibility rules while sharing preserved identity.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
