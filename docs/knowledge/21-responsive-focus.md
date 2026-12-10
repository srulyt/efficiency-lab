# Reflow must preserve action reachability

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-11-12.
Record: focused maintenance knowledge.

## Working distinction

Mobile navigation is an interaction state, not just a CSS
breakpoint. App makes the main workspace inert while the sidebar
dialog is open and confines Tab to the sidebar buttons.

## Source interpretation

Escape closes navigation and returns focus to the trigger.
Selecting a page instead schedules focus on main content, giving
those two exits different destinations.

## Discriminating evidence

A horizontally scrolling task table can be an intentional
small-screen presentation. Assess reachability and labels before
declaring every overflow a defect.

## Overgeneralization to avoid

Keyboard support in source is not proof of a completed
walkthrough. Record which viewport and input method were
actually exercised.

## Counterexample

Opening navigation moves focus into a constrained modal-like
area. Test Shift-Tab at the first available button as well as
Tab at the last, since one direction alone misses half the
containment.

## Reproduction boundary

Closing through the backdrop and closing through Escape should
both leave a useful focus destination. Selecting another page
intentionally follows a different path by focusing main content.

## Change implication

An inert background can prevent accidental interaction while
navigation is open. It must not be used as evidence that every
modal form has been checked; those controls have their own
shared component path.

## Additional compatibility qualification

A resize that leaves mobile mode closes the sidebar state
through its media listener. Do not retain a stale modal
interpretation after the navigation becomes an ordinary desktop
region.

## Trace capsule

- Entry: `src/frontend/App.tsx`
- Boundary: `Existing browser interactions`
- Inspection symbol: `Tasks`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Follow Escape focus.
- Follow navigation focus.
- Reach scrolling row actions.

## Related canonical records

- [Decision rationale](../adr/024-responsive-operability.md).
- [Acceptance ledger](../specifications/responsive-layout/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-accessibility-review/SKILL.md).

## Residual boundary

A keyboard pass over navigation is not a blanket claim about
every modal. Shared source components reduce duplication, but
each changed interaction still needs its own relevant
observation.

## Modeled worked cases

### Navigation and modal exits are not interchangeable

At the narrow sidebar breakpoint, Escape closes navigation and returns focus
to its trigger, while selecting another page schedules focus in main
content. A task modal has a different context, especially when its saved row
no longer matches the filter. One generic return-to-trigger rule cannot be
assumed across all three transitions.

Inspect each owner rather than infer behavior from shared visual overlay
styling. App controls sidebar containment and inert background. Form/modal
code controls editing. Tasks controls which rows survive refresh. A missing
row is a legitimate state that recovery must accommodate without falsifying
filters.

A useful browser sequence records viewport and input method, traverses Tab
in both directions, uses Escape, then navigates and opens a task dialog.
Each actual focus destination is observed. A screenshot cannot show
containment, and source-level focus calls only show intended paths.

The modeled handoff names the specific transition under review and any
unavailable checks. It does not declare the entire app accessible because
the navigation loop works, or redesign the layout because one return target
is uncertain. Distinct receipts preserve both useful shared reasoning and
the boundaries that require their own interaction evidence.
