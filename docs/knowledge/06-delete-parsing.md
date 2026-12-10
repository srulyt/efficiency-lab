# A bodyless delete is not a JSON error

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-11-20.
Record: focused maintenance knowledge.

## Working distinction

The request helper handles 204 before calling response.json.
This branch is a correctness requirement, not a workaround for
malformed JSON.

## Source interpretation

A server integration test can establish deletion while the UI
still reports an error if another client helper tries to decode
the empty body. Follow the actual helper used by Tasks.

## Discriminating evidence

The retained activity row is a separate representation of the
past task mutation. Its taskId becomes null, but its title
snapshot is still meaningful.

## Overgeneralization to avoid

Absence from a filtered collection is weaker deletion evidence
than a direct later read under a neutral view. Keep the current
filters in the receipt.

## Counterexample

If deletion reports an error, inspect the network status before
proposing a server change. A successful 204 followed by a parser
exception points to response handling rather than an
unsuccessful removal.

## Reproduction boundary

A retained deleted activity entry is not a ghost task. Its null
live reference and saved title represent a past mutation, while
the task collection correctly no longer contains that identity.

## Change implication

Confirmation cancellation is separate from failure recovery.
Neither should call DELETE, but a rejected confirmed request
must preserve the error context until the user can decide what
to do next.

## Additional compatibility qualification

Do not interpret the activity row's nullable reference as a
second deletion failure. It is the intended foreign-key result
of preserving readable history after the task is gone.

## Trace capsule

- Entry: `src/frontend/Tasks.tsx`
- Boundary: `DELETE /api/tasks/:id`
- Inspection symbol: `deleteTask`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Observe the 204 branch.
- Read the later collection.
- Inspect the retained title snapshot.

## Related canonical records

- [Decision rationale](../adr/010-bodyless-deletion.md).
- [Acceptance ledger](../specifications/task-deletion/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-rest-endpoints/SKILL.md).

## Residual boundary

No retry-idempotency promise follows from HTTP 204. A later
delete against a valid but missing identity can reach a
different lookup result and must follow the actual endpoint
contract.

## Modeled worked cases

### No content is not malformed JSON

A task DELETE returns 204 and no response body. Calling response.json
afterward is an additional client action, not part of successful deletion.
Its failure can show an error even though a later task collection correctly
omits the record. The two observations do not contradict each other.

request branches before parsing on this status. Keep that behavior distinct
from a successful JSON response containing an empty object, which has an
actual representation. The route should not acquire a body merely to
accommodate a client that ignored the accepted status semantics.

Inspect the helper used by the real button, its success callback, and
pending cleanup. Retain the target ID and a second task. Confirmed
cancellation sends no request; confirmed failure leaves the row context;
successful deletion closes and refreshes. Those transitions need different
assertions.

The modeled knowledge handoff points callers to the 204 boundary and asks
verification to establish later absence independently. Retained recent
activity may still mention the task through a snapshot and nullable
reference; that is not evidence that deletion failed. No undo, trash, or
restore endpoint is implied by keeping readable task history after the
primary record is gone.
