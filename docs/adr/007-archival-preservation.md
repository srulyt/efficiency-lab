# ADR 007: Archive projects without deleting task history

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-09-11.
Record: architecture decision.

Status: accepted.

## Context

The project lifecycle needs a non-destructive way to leave
active organization.

## Selected boundary

Represent archival through the existing project update contract
and preserve task relationships.

## Alternatives not selected

### Alternative 1
Deleting projects would require a task-deletion policy not
requested.

### Alternative 2
Copying archived data to a second store would split identity.

## Consequences

- Selector visibility remains a separate UI rule.
- No project DELETE endpoint is introduced.

## Decision-specific qualification

Archival preservation includes an existing task retaining its
current project while edited. It does not permit a different
task to be newly assigned into that archived project.


## Review dimensions

- Affected domain: Assess architectural fit.
- Chronology position: decision 7 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if permanent project removal is explicitly requested.
That would require a separate decision about retained task
relationships and history, rather than relabeling the existing
archival action as deletion.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-architecture-review/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
