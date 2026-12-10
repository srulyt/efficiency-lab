---
name: flowdesk-loading-states
description: "Distinguish waiting, empty results, failed requests, and successful updates."
---

# Model asynchronous interface states

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Initial list requests, editor submissions, dashboard refresh,
and settings persistence.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The first resource request can show Loading before data exists.

### Check 2
A refresh can retain prior data while the pending indicator
remains honest.

### Check 3
Task result copy says Updating tasks rather than reporting a
temporary zero.

### Check 4
Project boot failure differs from a later project refresh
failure.

### Check 5
Manual retry increments an attempt counter; it is not an
unbounded retry loop.

### Check 6
An abort caused by an obsolete read should not become a
user-facing failure.

## Additional contrasts

### Contrast 1
Saving settings should not disable unrelated navigation
indefinitely.

### Contrast 2
A request rejection is not the same state as an HTTP error
response.

## Boundary exercises

### Exercise 1
A list refresh begins after data already exists. The pending
label can change while rows remain useful; replacing them with
an empty-state assertion would make a temporary request
lifecycle look like a real data result.

### Exercise 2
A manual retry should be observable as a new attempt after a
failure. It must not be described as a background reliability
mechanism, and a persistent failure should leave controls
available rather than loop indefinitely.

## Focused reasoning steps

- Ensure an older response cannot replace newer intended state.
- Keep a failed write visible and actionable without automatic
  retry loops.

## Evidence contract

A transition table describes idle, pending, success, empty, and
error for the relevant request.

## Scope boundary

A loading-state improvement cannot change API response
envelopes.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Refresh is not an empty workspace

Tasks already displays several matching records when a saved edit advances
revision. A new read begins, but earlier data still exists. Replacing the
list immediately with Create your first task would assert a database fact
that no response established and would erase useful context during an
ordinary refresh.

The relevant distinction is freshness, not just array length. The screen can
retain rows while marking the table busy and updating its summary text. If
the new response is empty, the subsequent empty-state action depends on
active filters. If it fails, unavailability is not converted into zero
matching work.

Inspect useResource's data/loading/error lifecycle and Tasks' conditional
branches. Exercise an initial load, a revision refresh with retained data,
an empty successful result, and a rejected result as separate states. A
screenshot taken between requests cannot explain which transition occurred
or whether stale controls remain actionable.

The modeled handoff preserves useful content without pretending it is
freshly confirmed. It names the busy affordance and recovery path rather
than introducing a new cache. The test packet distinguishes initial and
refresh observations, and any unexecuted browser timing scenario remains a
limitation instead of an inferred successful interaction.

### Settings save that finishes unsuccessfully

A preferences checkbox changes locally and the save request starts. The
application should not disable unrelated navigation indefinitely, but it
must also avoid announcing durable success merely because the control
responded. The request can complete with a safe rejection while the draft
remains visible.

PreferencesForm clears busy in finally and calls onSaved only after an
accepted response. App's success notice is therefore downstream of
persistence, not the input event. A blanket pending spinner around the
entire workspace would couple unrelated actions to one form's lifecycle
without a product need.

Evidence follows draft change, pending submit, rejection, restored controls,
and the saved value retained by the parent. A subsequent correction is
explicit user action. Do not add a background retry loop or treat a local
dirty indicator as proof that the database has accepted the preference.

The modeled loading-state handoff gives the reviewer a state transition
table for this one write. It preserves separate draft and accepted values
and asks the final report to identify what was actually observed. The
outcome is honest feedback, not a promise of remote synchronization, offline
queues, or an always-successful settings service.
