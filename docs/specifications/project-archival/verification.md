# Project archival: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-08.
Record: implemented-feature verification.

## Current check design

Trace `checkAssignment` from `src/frontend/Projects.tsx` through `PATCH
/api/projects/:id`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
Assert the project lifecycle result and the linked task relationship separately. A
route can correctly return {project} while a later query accidentally hides
preserved tasks, so at least one consumer-side contrast is needed.

### Verification perspective 2
A useful join fixture contains an active project, an archived project, and tasks
linked to both. The expected rows depend on the specific view, but the fixture
exposes an accidental inner filter that would be invisible in an all-active
dataset.

### Verification perspective 3
If a multi-statement archival operation exists in current source, inspect its
failure boundary using the isolated harness. Do not assume one exists merely
because the feature sounds historical, and do not introduce a transaction around
unrelated reads.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
