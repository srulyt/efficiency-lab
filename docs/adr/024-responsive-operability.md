# ADR 024: Preserve controls during narrow-layout reflow

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-11-05.
Record: architecture decision.

Status: accepted.

## Context

Dense task controls can overflow or disappear under narrow
screens and zoom.

## Selected boundary

Preserve reachable actions, labels, and focus while allowing
layout to reflow.

## Alternatives not selected

### Alternative 1
Hiding essential actions creates an incomplete mobile workflow.

### Alternative 2
A separate mobile implementation duplicates business behavior.

## Consequences

- Keyboard and zoom checks remain distinct from viewport
  resizing.
- Layout must not change API contracts.

## Decision-specific qualification

The mobile sidebar has interaction semantics beyond width: inert
background, focus containment, Escape behavior, and destination
focus after navigation must be considered separately.


## Review dimensions

- Affected domain: Review interaction accessibility.
- Chronology position: decision 24 in the eighteen-month model.
- Evidence class: deliberation, not executed measurement.

## Revisit threshold

Revisit if navigation or task actions change their interaction
model. Assess focus destinations, inert regions, and control
reachability rather than treating a new breakpoint or visual
arrangement as purely cosmetic.

## Method and chronology

- [Domain review method](../../.github/skills/flowdesk-accessibility-review/SKILL.md).
- [Full status index](README.md).

## Compatibility record

Current source was read on 2026-12-10; no past command outcome
is asserted.
