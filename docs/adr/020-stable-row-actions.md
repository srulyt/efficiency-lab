# ADR 020: Keep row actions tied to identity under sorting

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-07-02.
Record: architecture decision.

Status: accepted.

## Context

Filtering and sorting can change row position between rendering
and a user action.

## Selected boundary

Use task identifiers for keys, editing, and deletion targets.

## Alternatives not selected

### Alternative 1
Using array indices is convenient but can associate state with
the wrong task.

### Alternative 2
Using task titles fails when labels duplicate.

## Consequences

- Tests combine a nondefault order with a mutation.
- An editor draft follows the selected identifier, not the old
  row number.

## Decision-specific qualification

A row's visible title can duplicate another task's title. The
persistence target remains task.id even when an accessible
action name necessarily includes human-readable content.


## Review dimensions

- Affected domain: Maintain React component boundaries.
- Chronology position: decision 20 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if task identity itself changes under an accepted
migration. A reorder, duplicate title, or filtered disappearance
is not enough; those are precisely the conditions stable row
targeting already handles.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-react-components/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
