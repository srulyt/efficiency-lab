# Review 18: Narrow-layout action and focus review

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-11-26.
Record: tabletop review.

## Deliberation 1

The modeled accessibility perspective challenged a layout that avoided horizontal
overflow by clipping row actions. A clean screenshot was not enough if keyboard
focus or the save control became unreachable.

## Deliberation 2

The product perspective retained the same journeys at narrow width instead of
accepting a reduced mobile feature set. Long labels, validation feedback, and tab
order were examined as operating conditions, not decorative edge cases.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/responsive-layout/acceptance.md).
- [Observation design](../specifications/responsive-layout/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-accessibility-review/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### A clean screenshot can hide an unusable action

The modeled review receives narrow screenshots that look tidy because a long
task row and modal action are clipped. Visual compactness is not sufficient
if keyboard focus can move to an offscreen control without a usable scroll
path. The concern is operability, not aesthetic preference for wider
spacing.

Inspect styles.css overflow, task table controls, modal layout, App's narrow
navigation behavior, and focus indicators. Navigation at the breakpoint
makes main inert and contains Tab among its buttons; Escape and destination
navigation have different focus targets. Do not infer modal behavior from
that sidebar implementation.

Operate forward and backward keyboard paths, horizontal table access, a
rejected save with preserved draft, and the reachable final action where
tooling permits. Record viewport and actual focused elements. Static roles
and source-level focus calls describe intent, while screenshots describe
appearance; neither replaces the operated journey.

The modeled handoff separates any concrete clipped-action finding from
optional visual polish and performance questions. It does not add a separate
mobile product, hide essential controls, or weaken field validation to
shorten the form. Layout fixes must preserve serialization and success/error
lifetimes.

The review remains scoped and truthful about unavailable enlarged-text,
assistive-technology, or browser checks. It claims no formal conformance or
real customer incident. Required evidence and repairs return to the common
finite process, rather than inventing screenshots or restarting unlimited
visual refinement under another workflow label.
