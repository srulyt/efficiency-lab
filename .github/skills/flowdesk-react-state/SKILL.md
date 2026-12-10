---
name: flowdesk-react-state
description: "Avoid conflicting sources of truth while preserving ordinary local editing behavior."
---

# Separate preferences, drafts, and server state

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Editor drafts, filter selections, fetched records, and
defaultSort/showCompleted preferences.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Tasks initializes sort and completed visibility from Settings at
mount.

### Check 2
App accepts saved settings separately from an unsaved
PreferencesForm draft.

### Check 3
A revision triggers resource refresh without changing every
local filter.

### Check 4
useResource cancels obsolete reads and guards against stale
completion.

### Check 5
A task moving outside the current predicate does not imply its
mutation failed.

### Check 6
Keep server records, local proposals, and derived presentation
distinguishable in a state diagram.

## Additional contrasts

### Contrast 1
A late task response must not reopen an editor the user closed.

### Contrast 2
A completed-task preference should not mutate stored statuses.

## Boundary exercises

### Exercise 1
A settings save on another page supplies a future default, not
an instruction to overwrite every active selection continuously.
Trace mount and accepted-prop boundaries before adding an effect
that resets task filters on every render.

### Exercise 2
When a request is aborted because search changed, do not report
the abort as the latest search failure. The resource hook's
current guard distinguishes obsolete work from the response that
still owns display state.

## Focused reasoning steps

- Keep preference centralization separate from blanket global
  component state.
- Handle a response arriving after a user changes selection or
  closes an editor.

## Evidence contract

A state ownership table names initialization, write owner,
persistence, and derived consumers.

## Scope boundary

This skill does not prescribe a state management dependency.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Saving preferences without commandeering active controls

A synthetic maintainer adds an effect that copies settings into every Tasks
state variable whenever props change. The intent is to keep defaults
synchronized, but a user may have deliberately chosen another sort or
visibility after the screen mounted. A later accepted preference response
would overwrite that local view intent.

App's savedSettings represents accepted persistence. Tasks initializes
defaultSort and showCompleted when mounted, then owns its temporary
selections. PreferencesForm has another draft lifetime before acceptance.
Treating all three as one global value removes useful distinctions and can
make a revision-driven task refresh unexpectedly change filters.

Inspect the initial useState expressions, App's onSaved callback, and which
events remount Tasks. A worked observation saves preferences, returns to
Tasks, changes a local selection, and refreshes records. The expected
initialization and preservation points should be stated separately. No
assumption of continuous cross-page synchronization is needed.

The modeled handoff retains initialization at the existing boundary and
rejects the blanket effect. It asks tests to observe the next task-view
mount rather than force immediate overwrite semantics. This is consistent
with centralized preference ownership without reviving the superseded idea
that every transient control belongs in a global state container.

### Older search results after a newer phrase

A user types a short search, then extends it before the first response
returns. The screen debounces the input and useResource associates a current
flag and AbortController with each effect. The older response must not
become the visible truth merely because it finishes last.

The tempting workaround is to store another filtered array or ignore errors
globally. Both introduce ambiguity: a copied array can diverge from the
query, and a blanket catch can hide a genuine failure of the latest request.
Cancellation is a lifecycle concern, not proof that the server never
processed the obsolete read.

Evidence includes the settled debounced path, effect cleanup, current checks
in then/catch/finally, and the rendered loading/error conditions. In a
browser-capable harness, arrange distinguishable result sets rather than
timing-only expectations. With source-only evidence, describe the guard as
written and leave the actual race observation unexecuted.

The modeled state handoff keeps the active query as the result owner and
flags no need for a second mutable collection. It distinguishes an aborted
obsolete request from a failed current request and records the relevant
limitation. The example does not add polling, indefinite retries, or a cache
to conceal uncertain ownership.
