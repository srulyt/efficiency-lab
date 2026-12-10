# Recent activity: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-09.
Record: implemented-feature specification.

## User outcome

Present the established recent change history as a readable, bounded timeline.

## Journey boundary

Create, update, or delete a task and inspect its recentActivity snapshot.

## Current compatibility, 2026-12-10

Only task create, update, and delete currently write activity. Project creation,
rename, and archival do not. Each entry contains id, taskId, title, action,
createdAt.

Titles are snapshots. Deletion nulls taskId while preserving title; action values
are created, updated, deleted. Sequence is an internal tie-breaker, not a public
field.

Source anchor: `src/backend/database.ts`; backend symbol `recordActivity`.

## Topic-specific analysis

### Specification perspective 1
Recent activity gives readable feedback about established changes. The field is
named recentActivity in dashboard statistics, but its exact item shape must be
discovered in current source rather than invented as an enterprise audit schema.

### Specification perspective 2
Chronology should follow the implemented ordering policy, including any tie
behavior actually specified. Rendering the timeline must not itself create new
change records.

### Specification perspective 3
Entries retain task-title snapshots. A later task rename creates a new updated
entry; deletion nulls the live reference without changing the saved title. Project
renames do not create or rewrite activity entries.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
