# Task deletion: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-11.
Record: implemented-feature verification.

## Current check design

Trace `deleteTask` from `src/frontend/Tasks.tsx` through `DELETE /api/tasks/:id`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
The API evidence includes HTTP 204, a bodyless response, and absence from a later
task list. Checking only status would miss a route that emits a body or fails to
remove the record.

### Verification perspective 2
The browser evidence distinguishes transport success from parse success. It must
follow the actual helper used by row actions rather than issuing an isolated
DELETE through a different test-only client.

### Verification perspective 3
After a successful removal, inspect where keyboard focus goes in the supported
interface. Do not claim formal conformance from this one observation, but record a
stranded focus target as a concrete interaction issue.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
