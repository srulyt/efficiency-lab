# Project creation: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-06.
Record: implemented-feature verification.

## Current check design

Trace `createProject` from `src/frontend/forms.tsx` through `POST /api/projects`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
The transport check should distinguish a project item envelope from the project
collection envelope. Assert the created object's identifier and label, then read
the collection through its public path. A status-only assertion would miss a shape
that the selector cannot consume.

### Verification perspective 2
The interface check starts before submit and follows pending, rejection,
correction, and success. Its purpose is to detect lost input or a form that closes
on any response. The historical record provides this design but no claimed browser
execution.

### Verification perspective 3
A duplicate-activation check, if supported by the existing harness, should observe
request count or resulting records. It must not depend on invented server
idempotency guarantees. A disabled pending submit is a local interaction
safeguard, not a distributed transaction protocol.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
