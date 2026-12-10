# Stable fixtures still require isolated databases

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-06-11.
Record: focused maintenance knowledge.

## Working distinction

createApp accepts an injected FlowDeskDatabase, and the database
can use :memory: with seed disabled. This is the intended seam
for isolated request tests.

## Source interpretation

Initialization creates settings even without seed records. A
test that assumes no settings row exists can misdiagnose correct
setup as leaked application state.

## Discriminating evidence

Numeric seed identities are deterministic within one dataset,
not globally available fixtures across unrelated tests.
Generated records should be addressed by returned UUID-prefixed
IDs.

## Overgeneralization to avoid

The reset path explicitly deletes activity before tasks and
projects inside a transaction. It is a data operation, not a
prerequisite for each integration assertion.

## Counterexample

Disabling seeding creates empty project and task collections,
not a schema-less database. Initialization still needs metadata
and a valid singleton settings record so ordinary API reads
remain well-defined.

## Reproduction boundary

Close the injected connection in test cleanup even when
assertions fail. A passing path alone does not establish that
failed runs leave no resources behind for the next isolated
case.

## Change implication

Do not make tests depend on their execution order to obtain
task-001. Either seed that dataset explicitly or retain the
identifier returned by a creation request in the same fixture.

## Additional compatibility qualification

The initialization metadata prevents reseeding an already
initialized connection. Reopening persistent test state without
controlling that marker is not equivalent to constructing a
fresh in-memory fixture for each case.

## Trace capsule

- Entry: `src/frontend/forms.tsx`
- Boundary: `POST /api/tasks`
- Inspection symbol: `createTask`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Inject the in-memory database.
- Check unseeded settings initialization.
- Close the isolated connection.

## Related canonical records

- [Decision rationale](../adr/019-isolated-test-databases.md).
- [Acceptance ledger](../specifications/task-creation/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-integration-tests/SKILL.md).

## Residual boundary

The fixture seam does not authorize resetting a developer's real
database. Isolated connection setup and cleanup remain distinct
from the explicit destructive reset entry point.

## Modeled worked cases

### Unseeded is not uninitialized

An in-memory FlowDeskDatabase is constructed with seed:false for a contract
test. Project and task collections begin empty, but settings has its
required default row. An assertion that every table must be empty would
confuse application initialization with sample-data seeding.

The constructor creates schema and defaults transactionally and closes on
setup failure. Tests can inject the connection into createApp without
importing the listening entry point. This exercises real native SQLite and
routing while avoiding a personal file, port allocation, or global process
lifecycle.

Inspect setup, resource closure, and any shared fixture factory before
interpreting a surprising count. A prior test's open connection or a default
seeded constructor can invalidate assumptions. Do not call db:reset to
repair a test fixture; that command has a separate destructive purpose.

The modeled handoff documents exactly which data is isolated and which
defaults are required. Newly created IDs come from responses, and
clock-sensitive assertions name their clock. A clean harness is evidence
hygiene, not a mock substitute for persistence, and it does not certify
production startup or file-journal behavior that the in-memory case never
exercised.
