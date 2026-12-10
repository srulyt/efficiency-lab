# Task status changes: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-12.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Keep wire enum values separate from human-readable labels.

### FD-02
Treat visible disappearance under a filter as an expected consequence, not an
automatic error.

### FD-03
Use the saved state as the basis for derived dashboard interpretation.

## Topic-specific analysis

### Decisions perspective 1
The closed enum was preferred over free text because filters and counts require
shared meaning. The tradeoff is that adding a future state would be an explicit
contract change, not merely new display copy.

### Decisions perspective 2
Labels were separated from wire values so presentation can use readable language
while persistence remains deterministic. A component should not serialize the
label back as the status.

### Decisions perspective 3
Derived counts were treated as consumers of status, not independent mutable
counters maintained by every button. The current source still needs discovery, but
any change must preserve coherent meaning across those consumers.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
