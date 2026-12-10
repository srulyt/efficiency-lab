# ADR 023: Make preference persistence feedback truthful

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-10-01.
Record: architecture decision.

Status: accepted.

## Context

A checkbox can change locally before a settings write succeeds.

## Selected boundary

Differentiate the local draft, pending save, saved preference,
and rejected save.

## Alternatives not selected

### Alternative 1
Always showing success hides persistence failure.

### Alternative 2
Blocking the entire workspace on a settings write is excessive.

## Consequences

- defaultSort and showCompleted remain the only named
  preferences here.
- A late response must not overwrite a newer intended selection.

## Decision-specific qualification

The success callback follows the accepted request, while a
rejected save retains the local proposal. An interactive
checkbox alone cannot serve as evidence that preferences were
persisted.


## Review dimensions

- Affected domain: Model asynchronous interface states.
- Chronology position: decision 23 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if settings persistence becomes asynchronous beyond the
current request boundary. Define accepted versus pending
feedback and response ownership instead of assuming every local
toggle can safely announce durability.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-loading-states/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
