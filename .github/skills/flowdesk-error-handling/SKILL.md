---
name: flowdesk-error-handling
description: "Translate failures into actionable feedback without fabricating success or leaking internals."
---

# Expose recoverable errors honestly

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

HTTP failures, JSON parse failures, validation messages, and
frontend recovery.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The public error object contains code and message under error.

### Check 2
Unexpected faults use INTERNAL_ERROR with a safe fixed message.

### Check 3
Malformed encoding, oversized bodies, and malformed URLs are
translated into client errors.

### Check 4
The request helper tolerates a non-JSON error body while
retaining a useful fallback message.

### Check 5
Error toasts persist until dismissed while success notices have
a timer.

### Check 6
A recovered control and retained draft are part of failure
handling, not optional decoration.

## Additional contrasts

### Contrast 1
A failed settings save must not claim persistence succeeded.

### Contrast 2
A rejected network request should re-enable the form.

## Boundary exercises

### Exercise 1
A non-JSON proxy error can make error-body parsing fail. The
request helper should retain a safe fallback message for the
original HTTP failure rather than exposing the secondary parser
exception as the only explanation.

### Exercise 2
A rejected delete has a confirmation-local error state. Clearing
that state when opening another task's confirmation is different
from pretending the prior deletion succeeded; record which
interaction owns the message.

## Focused reasoning steps

- Preserve the user's current form input after failed writes.
- Avoid swallowing a rejected promise merely to keep the console
  quiet.

## Evidence contract

An error scenario records the rejected action, safe feedback,
retained state, and recovery action.

## Scope boundary

An error-copy change does not authorize a new logging service.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### The error parser fails too

A synthetic proxy failure returns an HTML error page instead of the API's
JSON error envelope. request sees the unsuccessful status, tries to extract
a safe message, and encounters a decoding failure. That secondary failure
should not erase the useful fallback that the original request failed.

The alternative is a blanket catch that returns an empty success-shaped
object. That would make callers treat unavailable persistence as accepted
data. Another poor alternative exposes the raw parser exception while losing
the HTTP context. The current helper keeps a safe status-based message
unless a usable error.message is available.

Inspect response.ok handling, the nested error-body parse, and errorMessage
at the form or screen. Follow one failed read and one failed write
separately: a read offers retry, while a write preserves the draft or
confirmation context. The same text extraction mechanism does not make their
recovery states identical.

The modeled handoff asks for safe actionable feedback and continued
usability, not a new logging service or automatic retry queue. It labels the
proxy example as a reasoning case rather than claiming a real outage. The
final receipt must identify whether such a response was actually exercised
or only traced in source.

### A failed delete with the row still present

A deletion confirmation is open for a particular task and the request is
rejected. The selected record must not disappear as though persistence
succeeded. Tasks keeps deleteError with the confirmation and resets it when
a different task's deletion is opened, preserving the context of each
attempt.

The tradeoff is between local recovery and a global error banner that may no
longer identify the action. Closing the confirmation automatically would
lose both the selected task and the user's next choice. Resetting the whole
collection or database would be disproportionate and could destroy unrelated
work.

Inspect deleteBusy cleanup, the success-only setDeleting(null), and the
row's continued identity. Test cancellation separately from rejection:
cancellation sends no DELETE, while rejection follows a confirmed attempt.
If an optimistic removal is introduced later, its restoration must be
assessed by identifier rather than remembered row position.

The modeled handoff retains explicit user control over retry or cancel. It
gives code review a cleanup-path check and accessibility review a focus
question. It does not announce that the task was deleted, infer an undo
capability, or convert an unresolved server fault into a fabricated local
success.
