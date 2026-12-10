# Task priority editing: verification

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-01.
Record: implemented-feature verification.

## Current check design

Trace `listTasks` from `src/shared/types.ts` through `PATCH /api/tasks/:id`.
Assertions are selected from [AC-01 through AC-05](acceptance.md).
Actual command result: not asserted by this modeled record.

## Topic-specific analysis

### Verification perspective 1
A round-trip test covers each priority declared by the current contract and a
rejected arbitrary string. Record the values discovered rather than copying
hypothetical ones from another product.

### Verification perspective 2
A sorting check must compare priorities whose domain rank differs from their
textual ordering where such a contrast exists. If no such pair exists, explain the
limitation instead of claiming the fixture proves more than it does.

### Verification perspective 3
A display review checks text or accessible naming in addition to badge color. This
establishes that meaning survives color loss without pretending one badge check
proves the entire interface accessible.

## Receipt standard

[Current evidence fields and checkpoint procedure](../../workflows/06-testing.md).

## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Decisions](decisions.md).
