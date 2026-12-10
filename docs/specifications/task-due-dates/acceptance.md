# Task due dates: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-03.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
A saved date remains the intended calendar date after reload.

### AC-02
Clearing a due date follows explicit optional-field semantics.

### AC-03
An omitted due-date patch preserves the existing date.

### AC-04
A completed task with an old date is not unfinished overdue work.

### AC-05
A boundary-date test fixes its clock and timezone assumptions.

## Fixture discrimination

Public operation: `PATCH /api/tasks/:id`.

## Topic-specific analysis

### Acceptance perspective 1
Choose a calendar date whose representation could cross a local day boundary if
misinterpreted as a timestamp. After saving and reloading, compare the intended
date rather than a machine-specific formatted string.

### Acceptance perspective 2
With an explicit test clock, compare unfinished and completed tasks sharing an old
date. Only the unfinished case should contribute under the established overdue
rule.

### Acceptance perspective 3
Clear the date through its supported representation, then perform a separate
title-only patch on another dated task. This distinguishes intentional removal
from accidental defaulting.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
