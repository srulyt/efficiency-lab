# Task due dates: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-03.
Record: implemented-feature specification.

## User outcome

Keep due-date input, display, ordering, and overdue interpretation aligned.

## Journey boundary

Set or clear a task due date, save, and compare the list display with dashboard
overdue behavior.

## Current compatibility, 2026-12-10

dueDate is a valid YYYY-MM-DD string or null. The validator verifies an actual
calendar date by UTC round-trip. TaskForm converts a blank date input to null.

Dashboard overdue means noncompleted and dueDate earlier than the backend clock's
UTC date. Task row styling compares with localToday; timezone-boundary differences
must be reported, not silently redefined.

Source anchor: `src/backend/validation.ts`; backend symbol `dashboard`.

## Topic-specific analysis

### Specification perspective 1
A due date communicates the task's established scheduling value. A calendar date
and an instant are not interchangeable, so the current storage representation must
be discovered before adding conversions.

### Specification perspective 2
The same saved meaning must reach input controls, readable display, sorting, and
overdue interpretation. Comparing localized display strings would make behavior
depend on formatting rather than the domain value.

### Specification perspective 3
Absence is meaningful: an undated task is not automatically invalid or overdue.
Clearing an existing date differs from leaving it untouched during another edit.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
