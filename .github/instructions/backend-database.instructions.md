---
applyTo: "src/backend/**"
---

# Native SQLite query and mutation boundaries

Synthetic history; past outcomes are modeled, not production
evidence.

## Matching boundary

Applies to `src/backend/**`.

## Inspection 1

Sort expressions and direction come from closed allowlists.

Method: [flowdesk-sql-queries](../skills/flowdesk-sql-queries/SKILL.md).

## Inspection 2

Initialization writes metadata only after schema and seed setup
succeed.

Method: [flowdesk-sqlite-transactions](../skills/flowdesk-sqlite-transactions/SKILL.md).

## Inspection 3

Seed volume is forty tasks, not a production-scale benchmark.

Method: [flowdesk-performance-review](../skills/flowdesk-performance-review/SKILL.md).

## Source-reading questions

- Which predicate selects the rows?
- Which expression orders ties?
- Which writes share a transaction?

## Discriminating review example

A task mutation and its activity snapshot share a transaction,
but project rename does not create activity. Do not generalize
every update into a history write or add a new transaction
around unrelated reads simply because both methods touch the
database.


## Shared protocol

Use [the root protocol](../../AGENTS.md) for the fourteen exits.
Do not restart orchestration inside a specialist pass.
Current requirements outrank historical preferences.
