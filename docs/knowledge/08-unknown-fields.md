# Unknown input exposes stale caller intent

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-12-16.
Record: focused maintenance knowledge.

## Working distinction

Every write schema is a strict Zod object. A misspelled field
should fail rather than disappear silently, because apparent
success would conceal that the requested change never happened.

## Source interpretation

Strictness also covers task query keys. A query typo is not an
invitation to accept an arbitrary SQL fragment or silently
choose a different sort.

## Discriminating evidence

The historical permissive decision explains why an old example
might contain an ignored field. It is not a compatibility
guarantee after the explicit supersession.

## Overgeneralization to avoid

To prove atomic rejection, pair an unknown key with a valid
title change and compare the stored title afterward. A failure
status alone does not demonstrate absence of partial mutation.

## Counterexample

Unknown input must be distinguished from an omitted optional
field. The first conveys an unrecognized claim, while the second
can be legitimate partial-update intent that preserves the
stored value.

## Reproduction boundary

Do not add an extra-key compatibility branch because an old
example contains a typo. Check the superseding decision and
current requirements before changing the established strict
boundary.

## Change implication

A rejected query should not silently fall back to a default
order. Explicit failure keeps a caller typo observable instead
of returning plausible data with a different interpretation.

## Additional compatibility qualification

An invalid sort key should be rejected before the expression map
is indexed. The map is a closed implementation detail, not a
fallback vocabulary for arbitrary caller-supplied property
names.

## Trace capsule

- Entry: `src/frontend/forms.tsx`
- Boundary: `PATCH /api/tasks/:id`
- Inspection symbol: `updateTask`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Pair valid and unknown fields.
- Compare persistence after rejection.
- Inspect query-key strictness too.

## Related canonical records

- [Decision rationale](../adr/011-strict-write-validation.md).
- [Acceptance ledger](../specifications/task-editing/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-json-validation/SKILL.md).

## Residual boundary

A schema's accepted keys are not a general permission model. The
current local app validates shape and meaning without claiming
authenticated authorization or tenant isolation.

## Modeled worked cases

### A query typo can be an accepted-looking mistake

A caller sends a correctly spelled projectId together with an unsupported
query key intended to express priority. Ignoring the typo would return a
wider subset while appearing successful. The current task query object is
strict, so invalid keys fail instead of silently weakening the requested
conditions.

This is related to strict write validation but not identical evidence. A
write rejection must establish unchanged persistence. A query rejection must
establish that an apparently accepted list was not produced under incomplete
intent. Both protect caller understanding, not just SQL structure.

Inspect taskQuerySchema and route parsing before listTasks. Use a valid
companion predicate and distinct tasks so the hypothetical permissive result
would be observable. Separately test a write with a valid title and unknown
field when the maintenance slice touches mutation. Do not infer one boundary
from the other merely because Zod is used in both.

The modeled knowledge handoff retains the successor strictness decision and
labels old permissive examples historical. It does not add aliases for every
common misspelling or weaken object validation for convenience. A new
accepted field needs an explicit rule, type, caller meaning, and evidence,
not an unknown-key escape hatch.
