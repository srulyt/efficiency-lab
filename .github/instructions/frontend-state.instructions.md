---
applyTo: "src/frontend/**"
---

# Frontend state ownership and collection transformations

Synthetic history; past outcomes are modeled, not production
evidence.

## Matching boundary

Applies to `src/frontend/**`.

## Inspection 1

A revision triggers resource refresh without changing every
local filter.

Method: [flowdesk-react-state](../skills/flowdesk-react-state/SKILL.md).

## Inspection 2

Project boot failure differs from a later project refresh
failure.

Method: [flowdesk-loading-states](../skills/flowdesk-loading-states/SKILL.md).

## Inspection 3

The empty-result action clears filters; an unfiltered empty
workspace offers task creation.

Method: [flowdesk-tables-lists](../skills/flowdesk-tables-lists/SKILL.md).

## Source-reading questions

- Which value is a saved preference?
- Which value is an unsaved draft?
- Which response can become obsolete?

## Discriminating review example

A successful settings save supplies future defaults, while a
task revision refreshes records. Neither event should
indiscriminately replace every local filter or editor proposal.
Trace initialization and accepted-response ownership before
adding a synchronization effect to solve a perceived
inconsistency.


## Shared protocol

Use [the root protocol](../../AGENTS.md) for the fourteen exits.
Do not restart orchestration inside a specialist pass.
Current requirements outrank historical preferences.
