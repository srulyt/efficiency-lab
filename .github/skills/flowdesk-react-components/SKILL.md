---
name: flowdesk-react-components
description: "Keep rendering, local interaction, and transport responsibilities understandable."
---

# Maintain React component boundaries

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

React 19 components under src/frontend, including task lists,
editors, and dashboard views.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
App owns page navigation and the shared revision used to refresh
affected resources.

### Check 2
Tasks owns editor and deletion-confirmation selection locally.

### Check 3
TaskForm receives the record being edited; its draft does not
belong to a row index.

### Check 4
Dashboard renders the server projection rather than recomputing
every count from task rows.

### Check 5
Reusable Modal behavior is centralized in components.tsx.

### Check 6
Read component ownership before extracting a generic wrapper
with many unrelated callbacks.

## Additional contrasts

### Contrast 1
A display-only dashboard card should not own a duplicate fetch
lifecycle.

### Contrast 2
A reusable row must still expose an accessible task action name.

## Boundary exercises

### Exercise 1
Moving a task action into a reusable child must preserve the
record identity captured by the callback. A child that receives
only row position makes later sorting a correctness concern, not
merely a rendering concern.

### Exercise 2
Extracting a loading wrapper should not erase the difference
between first load and refresh. A useful existing view may
remain present during a refresh, while the initial request has
no trustworthy rows to display.

## Focused reasoning steps

- Separate event-triggered writes from rendering logic.
- Preserve labels, focus behavior, and error placement while
  moving markup.

## Evidence contract

Component-level behavior and one end-to-end event trace explain
why the boundary is safe.

## Scope boundary

No component rewrite is justified solely by the age of an
existing component.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Extracting a row action without losing identity

A fictional cleanup extracts task actions into a child component. The
proposed props include rowIndex, an icon, and a generic onAction callback.
Under a static list that appears adequate, but changing sort or receiving
refreshed data can put another task at the same position while a callback
still refers to the previous order.

The component boundary should express the domain action on the identified
task, not make the child reconstruct meaning from layout position.
Accessible names also need task context even if the visible action remains
an icon. Reusing an icon wrapper does not justify moving editor selection or
deletion state into that wrapper.

Inspect Tasks' task.id key, closures passed to setEditor and setDeleting,
pending disabling, and Confirmation ownership. Exercise an action after a
nondefault sort with two similarly named tasks. The useful assertion targets
the selected identifier, not simply whichever row appeared first after
rendering.

The modeled handoff accepts extraction only if those responsibilities remain
explicit. It gives the reviewer the action-target contrast and asks the
accessibility pass to check the retained name. It does not require a
repository-wide component hierarchy or split every span into a new
abstraction merely because some markup repeats.

### A shared loading wrapper that preserves meaning

A proposed ResourcePanel would replace each screen's loading and error
branches with one common wrapper. Dashboard has a raw projection, while
Tasks can retain earlier rows during refresh and distinguish filtered
emptiness from an unfiltered first-task state. A single empty boolean is not
enough to represent both experiences.

The tradeoff is useful structural reuse versus hiding product meaning behind
generic props. Initial loading has no established data; refresh may have
useful old data; failure says that a result is unavailable; an empty
filtered result is a successful observation. Rendering the same friendly
empty card for all four would be incorrect despite reducing JSX.

Read the current screen conditions and useResource fields before extracting
anything. Trace one initial read, one refresh after a mutation, one rejected
request, and one no-match response. Check whether the toolbar remains
available to recover from a narrow predicate. Do not infer the result from a
component snapshot alone.

The modeled component review allows a small shared visual shell but keeps
state interpretation at the screen that owns the journey. Its handoff names
the four transitions and the caller-specific empty action. That preserves
reusable presentation without creating a universal resource abstraction
whose configuration is harder to reason about than the original branches.
