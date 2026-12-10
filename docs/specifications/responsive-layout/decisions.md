# Responsive workspace layout: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-11.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Responsive presentation is not a separate mobile product.

### FD-02
Prefer resilient wrapping and sizing over hiding essential controls.

### FD-03
Check zoom and keyboard behavior separately from viewport width.

## Topic-specific analysis

### Decisions perspective 1
Reflow was preferred to hiding essential controls because the same product
journeys should remain available. A separate mobile implementation would duplicate
state and transport behavior without a requirement.

### Decisions perspective 2
Visual order was not allowed to silently replace meaningful keyboard order. A
layout change must be reviewed through actual interaction because DOM presence
alone does not establish operability.

### Decisions perspective 3
The work avoided a new design system dependency. Local resilient sizing and
wrapping can address demonstrated constraints while preserving current labels,
actions, and API ownership.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
