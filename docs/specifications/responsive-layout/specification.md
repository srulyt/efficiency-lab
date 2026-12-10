# Responsive workspace layout: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-11.
Record: implemented-feature specification.

## User outcome

Keep existing project and task journeys usable on narrow screens and enlarged
text.

## Journey boundary

Open a narrow viewport, reach the primary task actions, edit a field, and return
to the collection.

## Current compatibility, 2026-12-10

App uses a 760-pixel media query for navigation. An open mobile sidebar makes the
main workspace inert, traps Tab among its buttons, and restores the trigger on
Escape.

Tasks keeps its table in a scroll container; modal behavior is centralized in
components.tsx. Width checks are not a substitute for keyboard and focus
observations.

Source anchor: `src/frontend/App.tsx`; backend symbol `Tasks`.

## Topic-specific analysis

### Specification perspective 1
Responsive presentation keeps the same project and task journeys available under
narrow width and enlarged text. It is not a separate mobile product with reduced
business behavior.

### Specification perspective 2
Essential actions, labels, validation feedback, and focus indicators remain
reachable after reflow. Hiding a save control or clipping its focus ring is not an
acceptable substitute for fitting a dense layout.

### Specification perspective 3
Viewport width, zoom, keyboard operation, and readable action names are related
but distinct checks. A successful narrow screenshot cannot establish all four.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
