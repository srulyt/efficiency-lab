---
name: flowdesk-browser-tests
description: "Confirm that a real interaction reaches the intended persisted outcome and visible feedback."
---

# Exercise an observable user journey

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Project/task editing, combined filters, settings, error
recovery, and responsive navigation.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Use accessible action names from the current screen rather than
CSS-only selectors.

### Check 2
Wait for the debounced search result, not an arbitrary long
sleep.

### Check 3
Open task deletion through Confirmation instead of bypassing the
interface with a direct fetch.

### Check 4
Distinguish a default preference taking effect on remount from
an active local selection.

### Check 5
Record keyboard navigation separately from pointer interaction.

### Check 6
Do not create a new browser runner solely to turn an unavailable
capability into an asserted pass.

## Additional contrasts

### Contrast 1
A narrow viewport must not hide the primary create action.

### Contrast 2
A failed submit should retain the entered title.

## Boundary exercises

### Exercise 1
Search introduces a deliberate debounce before the request. Wait
for the observable result or request lifecycle supplied by the
existing runner rather than assuming every keystroke
synchronously changes the rows.

### Exercise 2
After opening mobile navigation, use Tab and Escape through the
actual interface. A direct state mutation or page evaluation
cannot demonstrate the focus trap and trigger restoration that
the user experiences.

## Focused reasoning steps

- Perform the user action without bypassing the actual form
  through page evaluation.
- Assert visible feedback and a persisted result when the
  journey includes saving.

## Evidence contract

A journey receipt lists starting state, actions, visible result,
and any persistence check.

## Scope boundary

No new test dependency is required merely to conceal unavailable
infrastructure.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Editing under a compound filtered view

A synthetic journey starts with a project filter, in-progress status, a
search phrase, and descending priority order. The selected task is edited
through its real modal and changed to completed. A successful save can
remove the row from the current subset without deleting it.

The browser exercise should use accessible controls and the actual form, not
page evaluation that writes directly to the API. Record the starting
conditions and wait for observable save feedback and refresh completion. If
a neutral follow-up view is needed to confirm persistence, make that
transition explicit rather than assuming row absence means success.

Inspect the task-specific action name, modal label, pending controls, and
focus after close. A screenshot alone cannot establish that the submitted
payload retained owner or that keyboard submission worked. Pair the
interaction with the appropriate public persistence observation without
turning the browser test into a hidden alternative implementation.

The modeled handoff asks for a reproducible journey receipt, not invented
screenshots. If the existing runner or browser is unavailable, the same
sequence remains a designed manual check marked not run. No new dependency
is installed merely to make the report look complete, and no active filter
is silently reset for test convenience.

### Navigation drawer and its two different exits

At a narrow viewport, App opens navigation as a dialog-like sidebar with the
main workspace inert. The first available button receives focus, Tab cycles
among buttons, and Escape closes the drawer while returning focus to the
trigger. Selecting a page instead schedules focus on main content.

A pointer-only test that clicks a destination can miss both containment
directions and the Escape path. Conversely, asserting an aria-modal
attribute without operating the controls shows intent but not usability. The
exercise should keep these observations separate from visual breakpoint
styling and table scrolling.

Use the existing browser runner to open navigation, traverse forward and
backward at the boundaries, close with Escape, reopen, and select another
page. Record viewport, input method, actual destination focus, and whether
background controls were operable while inert. Avoid arbitrary long sleeps
when observable state transitions are available.

The modeled handoff preserves the distinct exit destinations rather than
forcing every close to the same target. It reports only the actions actually
exercised and does not claim formal conformance or coverage of every form
modal. Shared source behavior can guide selection, but it cannot transfer an
unexecuted observation from one interaction to another.
