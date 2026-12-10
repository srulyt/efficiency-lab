# Task priority filtering: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-06.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Filtering is a read operation distinct from reprioritizing a task.

### FD-02
Use shared priority interpretation rather than a second UI-only enumeration.

### FD-03
Do not introduce multiple-priority selection without authority.

## Topic-specific analysis

### Decisions perspective 1
The filter reused domain values but not the editor's mutation responsibility.
Sharing data definitions is useful; conflating read and write events is not.

### Decisions perspective 2
Selective reset was retained as the least surprising effect of clearing one
control. A separate reset-all affordance would require its own product authority
rather than being hidden in priority clearing.

### Decisions perspective 3
The feature did not add calculated urgency from due dates. That would combine two
independent task attributes into a new domain concept absent from the existing
filter contract.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
