# Responsive workspace layout: acceptance

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-11.
Record: implemented-feature acceptance.

## Canonical scenario ledger

These examples define expected observations, not historical test passes.

### AC-01
Primary create and save controls remain reachable.

### AC-02
Long task and project names do not cover neighboring actions.

### AC-03
Filter controls remain identifiable when wrapped.

### AC-04
Keyboard focus stays visible near a constrained viewport edge.

### AC-05
An editor error remains associated with its field after layout reflow.

## Fixture discrimination

Public operation: `Existing browser interactions`.

## Topic-specific analysis

### Acceptance perspective 1
At a constrained viewport, reach the primary create action and complete a task
edit using the existing controls. A layout that merely avoids horizontal scroll
but hides actions does not satisfy the journey.

### Acceptance perspective 2
Use a long task title and project label together. Their wrapping must not cover
neighboring actions or make row-level buttons indistinguishable.

### Acceptance perspective 3
Navigate by keyboard after validation feedback appears and after the editor
closes. Observe focus visibility and destination rather than inferring them from
CSS class names.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
