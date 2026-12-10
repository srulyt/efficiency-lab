# ADR 010: Keep successful task deletion bodyless

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-11-13.
Record: architecture decision.

Status: accepted.

## Context

A deleted task has no returned replacement representation.

## Selected boundary

DELETE /api/tasks/:id returns HTTP 204 and no JSON body.

## Alternatives not selected

### Alternative 1
Returning the old task adds an unnecessary success shape.

### Alternative 2
Returning an empty object invites unconditional JSON parsing
everywhere.

## Consequences

- The frontend request helper branches before parsing a 204.
- Tests assert both status and absence in a later list.

## Decision-specific qualification

The successful status does not imply a deleted-task
representation exists. Client parsing must branch before JSON
decoding, and deletion evidence should include a later
collection read.


## Review dimensions

- Affected domain: Preserve HTTP endpoint contracts.
- Chronology position: decision 10 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if deletion must return a real accepted representation
for a demonstrated consumer. A helper's unconditional JSON
parsing is not by itself a reason to redefine the bodyless
success contract.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-rest-endpoints/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
