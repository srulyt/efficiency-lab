# Safe failure text preserves useful context

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-12-23.
Record: focused maintenance knowledge.

## Working distinction

The public error representation has a code and message under
error. Unexpected faults use a fixed safe message; optional
onError receives diagnostic context outside the response.

## Source interpretation

A malformed JSON body and a valid object with an invalid status
reach different branches but both become client-correctable 400
responses.

## Discriminating evidence

Do not copy a stack or database path into a review just to prove
it was hidden. Identify the translation branch and the response
assertion instead.

## Overgeneralization to avoid

Frontend recovery must restore usability as well as display
text. A rejected request that leaves a fieldset disabled is
still an interaction failure.

## Counterexample

A known missing resource can carry a useful safe message without
exposing implementation internals. Treating every exception as
an identical opaque failure would erase client-correctable
distinctions already present in the API.

## Reproduction boundary

The optional diagnostic callback is not a new external logging
service. Its existence should not be used to claim production
monitoring, alerting, or historical incident evidence in this
local workshop.

## Change implication

A retry action should address the failed read rather than mutate
unrelated application state. Restoring usability does not
require clearing filters, resetting the database, or
manufacturing substitute records.

## Additional compatibility qualification

Returning an error body under a success status would force
callers to guess which branch occurred. Preserve HTTP status
meaning alongside the safe error envelope rather than making
message text the control protocol.

## Trace capsule

- Entry: `src/backend/app.ts`
- Boundary: `Error boundary after /api routes`
- Inspection symbol: `createApp`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Trace the public code.
- Keep diagnostics out of copy.
- Restore interaction usability.

## Related canonical records

- [Decision rationale](../adr/012-safe-error-boundary.md).
- [Acceptance ledger](../specifications/error-states/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-error-handling/SKILL.md).

## Residual boundary

Safe error translation does not certify observability
infrastructure. The application exposes a diagnostic callback
seam, but this history asserts no deployed monitoring, alert
routing, or incident response process.

## Modeled worked cases

### Three failures that share a safe envelope

A malformed request body, a valid missing task ID, and an unexpected
internal exception all reach public failure handling. Their statuses and
codes differ, but callers consistently receive error.code and error.message.
A shared representation does not mean every cause should be called invalid
input.

Inspect parser translation, notFound, and the final error middleware. Safe
unexpected failure avoids returning stack, SQL, or local filesystem paths.
The review should identify the boundary without copying sensitive internal
diagnostics into the authored record or implying that a real production
disclosure occurred.

For a form, the safe message supports correction while the draft remains.
For a failed list read, retry is explicit. For deletion, the selected
confirmation context remains useful. Error extraction can be shared even
though recovery state belongs to different consumers.

The modeled handoff names the exercised status/code contrast and whether
recovery was actually operated. A source walk can support intended mapping,
but it does not prove a browser journey. No authentication challenge, remote
logging platform, incident timeline, or automatic retry service is invented;
the note stays with safe boundaries and the local application's existing
recovery affordances.
