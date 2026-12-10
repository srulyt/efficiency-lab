# Error and recovery states: specification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-11.
Record: implemented-feature specification.

## User outcome

Make existing failures understandable while preserving correct data and user
intent.

## Journey boundary

Trigger a controlled invalid request or unavailable response in the existing
harness and correct the action.

## Current compatibility, 2026-12-10

createApp maps ZodError to 400 INVALID_REQUEST, missing resources to 404
NOT_FOUND, and unexpected faults to 500 INTERNAL_ERROR. Responses use
{error:{code,message}}.

Malformed or oversized JSON and malformed URLs receive safe 400 responses.
useResource aborts obsolete reads and exposes retry; form submission errors retain
their component state.

Source anchor: `src/backend/app.ts`; backend symbol `createApp`.

## Topic-specific analysis

### Specification perspective 1
Error handling preserves the difference between invalid input, missing resources,
unavailable transport, and unexpected server faults according to the existing HTTP
contract. It does not flatten every outcome into an empty successful object.

### Specification perspective 2
Recovery preserves useful state: a failed create keeps entered input, a failed
edit keeps its draft, and a failed delete does not silently remove the saved task
from the user's understanding.

### Specification perspective 3
Public feedback must not expose SQL statements, stack traces, or local filesystem
paths. Safe copy can still identify the attempted action and explain what the user
can correct.


## Package navigation

- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
- [Decisions](decisions.md).
