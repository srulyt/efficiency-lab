# Task due dates: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-03.
Record: implemented-feature verification.

## Current check design

Trace `dashboard` from `src/backend/validation.ts` through `PATCH /api/tasks/:id`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
Every overdue-related check should state its clock and timezone assumptions in the
test setup or receipt. A test name mentioning yesterday is insufficient if its
fixture uses a hardcoded date and the real clock.

### Verification perspective 2
A date round-trip checks input, transport, persistence, and rendered
interpretation where each is actually exercised. A private helper test proves only
the helper boundary, not the browser control.

### Verification perspective 3
Include an absent-date contrast when testing sorting or counts. It catches code
that treats missing values as malformed timestamps or silently substitutes an
epoch date.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
