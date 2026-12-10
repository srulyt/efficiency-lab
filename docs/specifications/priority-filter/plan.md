# Task priority filtering: plan

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-06.
Record: implemented-feature plan.

## Historical sequencing rationale

Boundary under coordination: `GET /api/tasks?priority=...`.

## Topic-specific analysis

### Plan perspective 1
The modeled work reused the actual domain mapping rather than copying badge labels
into the filter. It first established membership for one priority against a
contrasting value.

### Plan perspective 2
The next slice combined priority with existing project and status conditions.
Selective clearing was tested before any shared control extraction so a reset-all
shortcut would not become embedded behavior.

### Plan perspective 3
The implementation handoff called out event-handler separation between filter
controls and task editors. Similar-looking selects were not treated as evidence
that they should share a mutation callback.

## Historical risk inventory

- A copied event handler can accidentally update the editor instead of the filter.
- Resetting a combined state object can clear unrelated controls.
- A stale badge comparison can disagree with the API value.

## Package navigation

- [Specification](specification.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
