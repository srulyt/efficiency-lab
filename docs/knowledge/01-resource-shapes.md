# Resource envelopes and the dashboard exception

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-07-29.
Record: focused maintenance knowledge.

## Working distinction

A transport helper cannot infer every response from the resource
name. Project and task collections are enveloped; dashboard and
settings are raw objects; deletion has no object at all. The
useful abstraction is explicit call-site shape, not a universal
unwrap rule.

## Source interpretation

request<T> performs a TypeScript assertion after JSON decoding.
Its generic parameter is not runtime validation. Reviewers
should separate the server's schema guarantee from the browser's
trust in a successful response.

## Discriminating evidence

A shape regression can survive a status-only API test and fail
at the first consumer property access. A small transport
assertion should therefore identify the top-level key, not
merely confirm that some JSON was returned.

## Overgeneralization to avoid

Do not fix a caller and server mismatch by accepting both old
and new envelopes indefinitely. That hides which contract is
current and can make malformed responses look legitimate.

## Counterexample

When introducing a helper, write down which operation owns
unwrapping. If both helper and component remove an envelope, a
correct response can become undefined even though each local
annotation still appears plausible.

## Reproduction boundary

A bodyless response and a successful empty collection have
different meanings. The first cannot be decoded; the second has
a legitimate collection shape and can support an empty-state
assertion in its consumer.

## Change implication

Keep settings' raw response visible in a transport example.
Otherwise resource-envelope guidance can accidentally become a
universal rule that breaks preferences while leaving project and
task tests apparently unaffected.

## Trace capsule

- Entry: `src/frontend/forms.tsx`
- Boundary: `POST /api/tasks`
- Inspection symbol: `createTask`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Identify envelope ownership.
- Distinguish empty body from empty object.
- Locate the actual response consumer.

## Related canonical records

- [Decision rationale](../adr/004-response-envelopes.md).
- [Acceptance ledger](../specifications/task-creation/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-rest-endpoints/SKILL.md).

## Residual boundary

This note does not add runtime decoding to request<T>. A future
decoder would need its own accepted behavior and failure
semantics rather than being inferred from the existing generic
annotation.

## Modeled worked cases

### Reading a mixed-resource screen honestly

A fictional screen preparation fetches projects, tasks, dashboard, and
settings. The first two results are named collections, while the latter two
are raw objects. An adapter that takes Object.values(response)[0] could
appear to work for collections but turn dashboard into one number and
settings into one scalar.

The useful distinction is semantic response ownership, not whether all
values arrived through fetch. A collection screen needs the corresponding
list; the dashboard needs several coordinated fields; settings needs both
accepted preferences. A successful status cannot establish that the consumer
selected the right representation.

Inspect each route beside its caller type and initial rendering. A minimal
contrast observes an empty list envelope, a zero-valued dashboard object,
and false showCompleted. These values expose truthiness or
generic-unwrapping mistakes that populated happy-path objects can hide.
DELETE contributes a fourth shape: no representation at all.

The modeled knowledge handoff keeps the differences explicit rather than
recommending a universal normalizer. It tells a future maintainer where to
inspect and what counterexample matters. No new endpoint, client generator,
or compatibility layer is necessary unless an actual caller requirement
establishes one; existing wire differences are not defects merely because
they resist a one-line abstraction.
