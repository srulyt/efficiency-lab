---
applyTo: "src/shared/**"
---

# Shared public domain declarations

Synthetic history; past outcomes are modeled, not production
evidence.

## Matching boundary

Applies to `src/shared/**`.

## Inspection 1

The status union and its readable-label record have related but
distinct roles.

Method: [flowdesk-typescript](../skills/flowdesk-typescript/SKILL.md).

## Inspection 2

The project archival flag is archived, not a deleted-state
alias.

Method: [flowdesk-naming](../skills/flowdesk-naming/SKILL.md).

## Inspection 3

A full-form browser PATCH does not justify removing omission
support from the API.

Method: [flowdesk-architecture-review](../skills/flowdesk-architecture-review/SKILL.md).

## Source-reading questions

- Does the wire value remain stable?
- Which field actually admits null?
- Which consumer owns runtime validation?

## Discriminating review example

Task.dueDate admits null while owner remains nonempty text. A
convenient generic field-clearing type can erase that
distinction and encourage an invalid runtime payload. Review the
validator and browser normalization beside the shared
declaration before broadening a union.


## Shared protocol

Use [the root protocol](../../AGENTS.md) for the fourteen exits.
Do not restart orchestration inside a specialist pass.
Current requirements outrank historical preferences.
