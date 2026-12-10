---
name: flowdesk-accessibility-review
description: "Check that the changed experience remains perceivable, operable, and understandable."
---

# Review interaction accessibility

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Keyboard flow, visible labels, focus, errors, status feedback,
and narrow-screen usability.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The mobile sidebar has dialog semantics only while open on a
narrow viewport.

### Check 2
App restores focus differently after Escape and page navigation.

### Check 3
Task status controls include the task title in their accessible
name.

### Check 4
The table has scoped column headings and a named actions column.

### Check 5
Decorative priority bars do not replace the visible priority
label.

### Check 6
Exercise modal failure and close paths instead of assuming
source-level focus code guarantees every interaction.

## Additional contrasts

### Contrast 1
A disappearing filtered row should not strand focus in removed
content.

### Contrast 2
A horizontal layout must not make the save control unreachable.

## Boundary exercises

### Exercise 1
An icon-only row action can be visually recognizable and still
lack a useful programmatic name. Inspect the task-specific
aria-label and keyboard reachability rather than treating the
icon graphic as sufficient evidence.

### Exercise 2
A focus indicator clipped by overflow is still a usability issue
even if the button remains technically tabbable. Record the
viewport and interaction where clipping occurs rather than
inferring it from a stylesheet alone.

## Focused reasoning steps

- Ensure status is not communicated by color alone.
- Check zoom or a narrow viewport without assuming responsive
  CSS proves accessibility.

## Evidence contract

A walkthrough receipt states input method, viewport, action
sequence, result, and remaining gaps.

## Scope boundary

Accessibility improvements do not authorize a new design system.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Focus after a filtered task leaves the table

A keyboard user edits a task while an in-progress filter is active and
changes its status to completed. Persistence succeeds, the modal closes, and
the row no longer belongs in the table. Restoring focus to a control that no
longer exists would strand the interaction even though the data result is
correct.

The accessibility exercise separates membership correctness from focus
recovery. Forcing the completed task back into the subset would violate
filtering; clearing filters would discard view intent. The useful question
is which surviving control or region receives focus and whether success
feedback communicates the transition.

Inspect the modal close behavior, selected task identity, active query, and
live status feedback. Use keyboard navigation through opening, submit, and
return, not only a pointer click or static DOM assertion. Record viewport
and any error path exercised. Source-level focus code suggests intent but
cannot be reported as an observed walkthrough.

The modeled handoff asks for a concrete destination and bounded interaction
evidence without prescribing a new design system. It does not claim formal
conformance from one journey. The code and product roles retain their own
responsibilities, while the accessibility receipt names the precise
operability concern and any remaining browser limitation.

### A compact row with meaningful actions

At a constrained width, a task row presents edit and delete as icons beside
long title and project text. Removing visible button text can be reasonable,
but the action still needs a task-specific accessible name, reachable
target, and visible focus indicator. Decorative recognition is not a
programmatic label.

The tradeoff is space efficiency versus ambiguity, not a demand to redesign
all controls. Inspect the existing aria-labels and table headers before
adding duplicate hidden text or changing semantics. The priority bars are
decorative because a visible textual priority remains; their color or height
alone should not carry meaning.

Exercise Tab through the horizontally scrolling table, then open and cancel
a confirmation. Check whether overflow clips the focused control even though
it remains in the tab order. A tidy screenshot cannot establish those
observations, and a CSS breakpoint value is not proof that the save action
remains usable under enlarged text.

The modeled handoff records specific labels, focus visibility, and input
method. It keeps any unexecuted screen-reader or zoom checks explicit rather
than inheriting a general pass. No separate mobile feature set or new
component framework is introduced merely to make the review appear
comprehensive.
