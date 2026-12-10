# A changed checkbox is not yet a saved preference

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-10-08.
Record: focused maintenance knowledge.

## Working distinction

PreferencesForm sends both supported preference fields and calls
onSaved only after the request succeeds. The parent then updates
accepted settings and announces a successful save.

## Source interpretation

A rejected request leaves local draft values available and
clears busy in finally. The visual checkbox can still differ
from the last accepted value, which is an honest unsaved state
rather than a contradiction.

## Discriminating evidence

The task view's sort direction is not among persisted fields. A
receipt should not claim that defaultSort saves ascending or
descending order.

## Overgeneralization to avoid

The dirty message compares draft values with saved props. Verify
that accepted props actually update before using that message as
persistence evidence.

## Counterexample

A success notice is downstream of onSaved, but a checkbox change
is upstream of the request. Keeping those events separate makes
failure presentation honest without making the interface feel
unresponsive.

## Reproduction boundary

Reopening settings should show accepted preferences rather than
a stale initial response. Follow the parent override before
introducing another fetch or a global state library to explain
the observed behavior.

## Change implication

A sort preference names a key, not direction. Adding an order
property during payload reconstruction would be an unknown write
field and should not be silently accepted by the strict schema.

## Additional compatibility qualification

An accepted preference response should be used as the
authoritative saved value. Reconstructing it from controls would
hide any server normalization or rejection and blur the point
where persistence actually became established.

## Trace capsule

- Entry: `src/frontend/App.tsx`
- Boundary: `PATCH /api/settings`
- Inspection symbol: `updateSettings`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Wait for accepted settings.
- Observe busy cleanup on rejection.
- Do not persist order accidentally.

## Related canonical records

- [Decision rationale](../adr/023-preference-save-feedback.md).
- [Acceptance ledger](../specifications/settings/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-loading-states/SKILL.md).

## Residual boundary

A successful settings response is current application evidence
only when actually observed. The synthetic review explains the
intended acceptance boundary and contains no inherited execution
result.

## Modeled worked cases

### The accepted response is the success boundary

A preferences form toggles showCompleted locally, submits, and receives a
rejection. The checkbox can remain in its draft state so the user can
correct or retry, but App must not publish the proposal as accepted settings
or show the success notice. Local responsiveness is not durable persistence.

PreferencesForm clears busy in finally and calls onSaved after request
resolves successfully. The response is a raw settings object, not
{settings}. A generic envelope adapter or success callback in finally could
each break this boundary for a different reason.

Inspect submit, safe error extraction, and App's savedSettings callback.
Observe pending, rejected, corrected, and accepted transitions separately
when browser tooling is available. The final accepted fields should match a
later settings read. No direction field is saved merely because task sort
direction is visible nearby.

The modeled handoff preserves draft recovery and user-controlled
resubmission. It does not add optimistic global persistence, an offline
queue, or indefinite retry. If only API checks ran, the receipt establishes
storage and shape, while notice timing and keyboard behavior remain
unexecuted interaction evidence rather than assumed consequences of the
code.
