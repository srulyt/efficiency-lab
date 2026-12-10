# Task editing: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-10.
Record: implemented-feature verification.

## Current check design

Trace `updateTask` from `src/frontend/forms.tsx` through `PATCH /api/tasks/:id`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
A high-value regression combines an existing owner with a title-only PATCH. It
would fail under replacement semantics and therefore protects a meaningful
behavior rather than restating a property accessor.

### Verification perspective 2
The UI check follows both success and rejection. On success, the returned object
reconciles correctly under the active order; on rejection, the input remains
available and pending controls recover.

### Verification perspective 3
Where current source permits closing or changing selection during a request, trace
the response recipient. Record the observed handling without asserting unsupported
multi-user concurrency guarantees or adding a new synchronization layer.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
