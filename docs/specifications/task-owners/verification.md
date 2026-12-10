# Task owner editing: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-02.
Record: implemented-feature verification.

## Current check design

Trace `patchTaskSchema` from `src/frontend/forms.tsx` through `PATCH
/api/tasks/:id`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
Use separate checks for setting, clearing, and omission. A single round-trip
assertion can pass while a title-only editor still erases the field through
default serialization.

### Verification perspective 2
For a rejected owner shape, assert that the existing task remains unchanged. This
checks runtime validation without assuming the browser's static type can constrain
arbitrary HTTP input.

### Verification perspective 3
A rendering observation should inspect the visible text and its context. No
account lookup, avatar request, email delivery, or permissions check belongs in
this feature's evidence unless current requirements add it.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
