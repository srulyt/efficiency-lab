# Workspace settings: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-10.
Record: implemented-feature verification.

## Current check design

Trace `updateSettings` from `src/frontend/App.tsx` through `PATCH /api/settings`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
A persistence check must re-read or reinitialize the setting through its actual
owner. Inspecting the checked property immediately after a click proves only local
state.

### Verification perspective 2
Use an unsupported sort value and a nonboolean showCompleted value as separate
runtime-validation contrasts if the current validator exposes those paths.
Rejection should not partially store the valid companion field.

### Verification perspective 3
Where overlapping saves are possible, trace which response can update the accepted
preference. Record the supported behavior without inventing multi-client
synchronization or a new concurrency protocol.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
