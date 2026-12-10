# Workflow 05: Backend development

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use for Express contracts and native SQLite behavior. The
backend remains a small explicit app/router/validation/database
boundary with separate startup and reset entry points.

## Topic procedure

### Step 1
Confirm the public method, expected status, and response
representation before editing. Projects and tasks use item or
collection envelopes; dashboard and settings are raw
projections.

### Step 2
Validate identifier, accepted keys, and values before entering a
mutating database method. Empty patches and unknown fields must
not become successful no-ops.

### Step 3
Keep route construction testable through createApp's injected
database. Avoid importing the listener into request tests or
using fixed ports where the current harness needs none.

### Step 4
Preserve bound values, closed sort expressions, row conversion,
and task/activity transaction boundaries. Native node:sqlite is
not an invitation to add an external driver.

### Step 5
Translate expected and unexpected failures through the existing
safe error boundary. Preserve useful client distinctions without
returning SQL, stack traces, or filesystem paths.

### Step 6
Verify positive response shape and rejection without partial
persistence. Include the relevant retained-assignment case when
archival affects a task update.

## Conditional handling

### Branch 1
If a browser helper dislikes HTTP 204, repair the actual
decoding path rather than changing the route to return an
unsupported object.

### Branch 2
If an archived project is involved, separate an existing
retained assignment from a new assignment; only the former has
the current preservation exception.

## Role and methods

- [backend-engineer](../../.github/agents/backend-engineer.agent.md).
- [flowdesk-express-routes](../../.github/skills/flowdesk-express-routes/SKILL.md).
- [flowdesk-json-validation](../../.github/skills/flowdesk-json-validation/SKILL.md).
- [flowdesk-sqlite-transactions](../../.github/skills/flowdesk-sqlite-transactions/SKILL.md).

## Exit evidence

The changed route and persistence path preserve the agreed
contract with focused integrated evidence.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### A patch that must remain genuinely partial

An inline status control sends only status, while TaskForm submits all
editable values. Both reach the same PATCH route. The backend workflow
begins from the public partial-update contract rather than treating the most
expansive caller as the only supported shape.

Trace strict body parsing before updateTask and the merge with the existing
task. Omitted owner, project, date, and priority preserve stored values.
Explicit null is accepted only for dueDate, not owner. An empty object or
unknown key is invalid even though a generic partial type might appear
permissive at compile time.

Design a populated fixture and a mixed valid/invalid request. The first
shows omission preservation; the second shows that validation rejects before
any companion title is saved. Inspect the transaction and activity snapshot
so an accepted mutation remains coherent and a rejected request leaves no
misleading update history.

Keep the route thin and the response {task}. Do not add defaults at parsing
time that turn absence into replacement, or move client presentation rules
into the HTTP handler. Use the existing injected database harness instead of
starting the production listener for every assertion.

The modeled handoff supplies exact changed schema or persistence boundaries,
targeted results, and integrated verification. It preserves status spellings
and generated identity semantics. Any frontend limitation is assigned to its
own evidence packet rather than solved by making the API less strict or
changing every response to one universal shape.

### Safe failures through middleware order

The second scenario considers malformed JSON and an unknown /api path when
frontend serving is enabled. Both should produce safe API errors, not an
HTML application document or an internal stack. Middleware order and final
error mapping are therefore part of the backend contract.

Inspect createApp's JSON parser, router mount, API miss handler, static
fallback, and four-argument error middleware. A route may be absent without
the application being unavailable. Parser failure occurs before route-level
Zod parsing, so testing only validation exceptions leaves an important
public boundary unexamined.

Use isolated requests for malformed input and a valid missing identity.
Assert the public code/message shape and unchanged persistence where
relevant, without exposing local paths or reproducing sensitive diagnostics.
Avoid brittle assertions about private stack traces or framework phrasing
beyond the accepted public message.

A repair should target the demonstrated ordering or translation cause. Do
not solve it by returning success for errors, wrapping every endpoint in
duplicate catches, or importing server.ts into integration tests. Startup
and routing have different owners, and a request-level test need not open a
port.

The modeled completion packet distinguishes executed negative cases from
source-only assurance and names any static-serving limitation. Separate
security review still independently inspects exposure. The workflow grants
no permission escalation, destructive reset, external deployment, or broad
Express rewrite merely because error behavior spans more than one
middleware.
