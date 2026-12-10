# Task priority editing: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-01.
Record: implemented-feature specification.

## User outcome

Express a task's existing priority value consistently across editing and display.

## Journey boundary

Choose an allowed priority in a task editor, save, and compare the label, filter,
and active order.

## Current compatibility, 2026-12-10

Shared priorities are low, medium, high. TaskForm renders those options, and
patchTaskSchema rejects every other value. The database comparator ranks low zero,
medium one, high two.

Direction is separate from rank. Descending order puts high first; the API default
order is asc, while Tasks initializes its direction to desc.

Source anchor: `src/shared/types.ts`; backend symbol `listTasks`.

## Topic-specific analysis

### Specification perspective 1
Priority is an existing task attribute whose allowed values and rank come from the
current shared declaration. This package intentionally avoids naming additional
levels that could contradict the actual application.

### Specification perspective 2
A priority control must preserve the difference between the stored value, a
readable label, and a visual treatment. Badge color can reinforce meaning but
cannot be the only available indication.

### Specification perspective 3
A saved priority can alter membership under a priority filter and position under a
priority-sensitive sort. Those are consequences of the same value, not separate
mutations issued by display components.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
