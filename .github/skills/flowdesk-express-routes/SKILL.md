---
name: flowdesk-express-routes
description: "Keep routing, validation, mutation, and error translation ordered and inspectable."
---

# Maintain Express 5 request boundaries

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

src/backend route composition, app startup separation, and
request error handling.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
createApp accepts a database so tests need not import the
socket-opening server.

### Check 2
express.json is mounted under /api with a 100kb limit.

### Check 3
Unknown API paths are handled before the optional static
frontend fallback.

### Check 4
The final error handler preserves already-sent response
handling.

### Check 5
Zod errors and ApiError take different branches into safe public
responses.

### Check 6
A route should parse its identifier and body before calling its
mutating database method.

## Additional contrasts

### Contrast 1
A route returning 204 should not append a response object later.

### Contrast 2
Importing the app for a test should not unexpectedly start a
public listener.

## Boundary exercises

### Exercise 1
Importing createApp for an integration test should permit an
injected database without starting the production listener.
Importing server startup instead can create port conflicts and
turn an isolated test into an environment-dependent process.

### Exercise 2
An unknown API path must not be answered by index.html through
the frontend fallback. Middleware order preserves the difference
between a missing API route and a client-side navigation path.

## Focused reasoning steps

- Keep response emission single-path so a failed branch cannot
  send twice.
- Check how asynchronous failures reach the final error boundary
  in this Express version.

## Evidence contract

A route trace identifies parser, validator, database call,
response, and final error mapping.

## Scope boundary

No new middleware dependency is needed solely to rearrange a
local handler.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### API miss versus frontend navigation

A request to an unknown /api path arrives while the built frontend is
configured. If a catch-all static fallback runs first, the caller could
receive index.html with a success status and then fail JSON decoding. A
route miss would masquerade as an application page.

Middleware order carries meaning here. createApp mounts JSON parsing and
apiRoutes under /api, then handles unknown API routes before the optional
static frontend fallback. A separate final response covers other missing
paths. These branches are not interchangeable just because all appear near
the bottom of app construction.

Inspect the mount order, named error translation, accepts('html') check, and
headers-sent guard. Use an API-shaped miss and an ordinary HTML navigation
contrast through the existing harness where supported. Reading only the
route table would not establish fallback behavior, and launching the
production listener is unnecessary for this request-level evidence.

The modeled handoff preserves safe JSON failure for API callers while
retaining client-side navigation. It identifies order as the relevant
boundary and avoids obsolete Express workarounds. The result is not a new
router framework or authentication layer, but a concrete explanation of why
a seemingly harmless fallback move can change public behavior.

### Testing the app without starting the listener

An integration test imports server.ts to obtain an Express instance. That
entry point opens the application listener, making the test depend on a
port, process cleanup, and a default database path. The current design
already offers createApp with an injected FlowDeskDatabase for isolated
requests.

The tradeoff is not realism versus mocking every layer. The request harness
can exercise real routing, Zod validation, and native SQLite with an
in-memory connection while avoiding the unrelated socket lifecycle.
Importing startup adds environmental uncertainty without improving evidence
about an item envelope or rejected patch.

Inspect AppOptions, createApp, server startup, and the test's cleanup.
Construct the isolated dependency using the existing seam, then close it
even if an assertion fails. A fixed port collision should be classified as
setup evidence, not repaired by changing the application route or weakening
assertions.

The modeled routing handoff names the app/server separation and exact
resource owner. It does not authorize resetting a personal database or
leaving a helper service running. A separate readiness check may start the
built server when required, but that is a different claim with its own
process and runtime receipt.
