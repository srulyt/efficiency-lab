# Workflow 03: Architecture assessment

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use when a change could move validation, state, query, or
public-contract ownership. Assess the actual eight-module
backend and small frontend rather than an imagined service
estate.

## Topic procedure

### Step 1
Independently locate the entry point, shared type, validator,
data method, and consumer for one behavior. An author's source
map is a handoff, not independent evidence.

### Step 2
Name the invariant and distinguish its owner from layers that
merely display or transport it. Query syntax belongs behind
persistence, while readable labels belong at presentation.

### Step 3
Read the accepted relevant decision and its explicit
supersession counterpart. The early global-state and
permissive-input preferences are historical, not default current
architecture.

### Step 4
Compare one realistic alternative against demonstrated coupling,
lifetime, and verification cost. A new library or service needs
more justification than a familiar design pattern.

### Step 5
Check how the selected boundary treats failure. Partial patches,
retained activity, and archive assignment need explicit
semantics before a convenience helper merges them together.

### Step 6
Record the chosen tradeoff and any durable decision change
without rewriting old rationale. Return a bounded assessment
before implementation hardens the choice.

## Conditional handling

### Branch 1
If source and ADR terminology differ, distinguish a renamed
implementation from a changed decision; do not declare a
migration solely because a file moved.

### Branch 2
If no invariant changes owner, explain why the local design
still fits instead of generating an unnecessary architecture
document or repository-wide abstraction.

## Role and methods

- [architect](../../.github/agents/architect.agent.md).
- [flowdesk-architecture-review](../../.github/skills/flowdesk-architecture-review/SKILL.md).
- [flowdesk-explore-repository](../../.github/skills/flowdesk-explore-repository/SKILL.md).

## Exit evidence

A source-backed boundary assessment names the selected option,
alternative, consequences, and decision-record requirement.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Should transient task controls become global state?

A proposal would lift search, filters, sort direction, modal drafts, and
saved preferences into one global store. Its stated motivation is
consistency after settings save. The assessment begins by separating
lifetimes rather than comparing state libraries or assuming that more
central ownership is automatically simpler.

App owns accepted settings and revision. Tasks initializes defaults at mount
and then owns current view intent. Forms own proposals until persistence
accepts them. Those boundaries let a user temporarily change the task view
without rewriting saved preferences and let a failed save preserve a draft
without publishing it as accepted state.

The alternative is not no shared state under any circumstances. It is the
smallest ownership change justified by a demonstrated problem. Compare a
blanket synchronization effect with initialization at the existing boundary,
using a local sort change followed by data refresh as the counterexample. An
effect that resets the local choice solves one perceived inconsistency by
creating another.

Inspect exact callers, effects, and response callbacks. Record which
consumers actually need the same accepted value and which merely start from
it. The superseded early global-state preference is historical context, not
authority to override the later centralized-preferences decision or current
product behavior.

The modeled decision retains narrow ownership unless new evidence
establishes a missing shared invariant. It hands a planner explicit
dependencies and no-change surfaces, not a platform migration disguised as a
small repair. Source inspection supports this reasoning, while actual
interaction and race observations remain separately identified evidence.

### Atomic history does not require an event platform

A reviewer proposes replacing task activity inserts with a browser event
queue and a generic event processor. The app currently performs task
mutation and snapshot insertion synchronously inside one native SQLite
transaction. Project changes do not create timeline entries, and the
activity projection returns the most recent ten task events.

The assessment writes the invariant first: an accepted task mutation has its
required activity snapshot, or both changes roll back. A browser queue would
miss direct callers and introduce a failure interval after task persistence.
A generic processor would also imply delivery, retries, deduplication, and
lifecycle responsibilities not present in the product.

Compare that proposal with retaining recordActivity in the persistence
boundary. Inspect createTask, updateTask, deleteTask, transaction cleanup,
and deletion's nullable task reference. A snapshot title should survive even
when its task is removed; a live join cannot substitute without changing
history meaning.

The evidence plan uses an isolated controlled failure where the current
harness can support it, plus public projection contrasts for title retention
and order. No real outage is claimed, and a source walkthrough is not
promoted into executed rollback proof. Performance claims require their own
measured sample.

The modeled handoff rejects unnecessary infrastructure while preserving a
future reconsideration condition: a real product need beyond the local
synchronous boundary. It does not declare distributed events inherently
wrong; it states why they do not solve the demonstrated maintenance need.
The resulting decision is bounded, reversible in principle, and explicit
about unimplemented assumptions.
