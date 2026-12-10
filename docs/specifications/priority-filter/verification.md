# Task priority filtering: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-06.
Record: implemented-feature verification.

## Current check design

Trace `listTasks` from `src/frontend/Tasks.tsx` through `GET
/api/tasks?priority=...`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
Use a fixture where each candidate passes some but not all conditions. A dataset
in which every condition selects the same record would let incorrect predicate
composition pass.

### Verification perspective 2
A read-only interaction receipt can observe that no write occurs when the filter
changes, if the existing harness exposes requests. Otherwise trace the handler and
state ownership without fabricating a network log.

### Verification perspective 3
A task edit under an active priority filter should retain identity and current
selection. The resulting row membership is checked separately from persistence
success.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
