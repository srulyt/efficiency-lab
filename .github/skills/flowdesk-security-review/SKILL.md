---
name: flowdesk-security-review
description: "Evaluate concrete input, SQL, output, and error boundaries without inventing a threat model."
---

# Review local input and trust boundaries

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Local HTTP requests, JSON validation, native SQLite parameters,
frontend rendering, and safe error text.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Review strict key validation as well as enum value checks.

### Check 2
Trace search into both binding and LIKE escaping.

### Check 3
Check closed SQL identifiers independently from bound data
values.

### Check 4
Ordinary React text rendering is different from interpreting
task content as markup.

### Check 5
Confirm safe error translation without copying internal paths
into public notes.

### Check 6
Do not invent authentication, tenancy guarantees, or destructive
probes absent from the task.

## Additional contrasts

### Contrast 1
An unknown patch field must not become an unreviewed persistence
property.

### Contrast 2
A malformed JSON body must fail before any mutation.

## Boundary exercises

### Exercise 1
Rejecting an invalid status does not establish safety for an
unknown key or dynamic sort identifier. Trace the actual path
from untrusted input to its sink rather than treating one
negative request as universal boundary coverage.

### Exercise 2
Displaying markup-looking task content as ordinary React text is
a relevant safeguard. Do not turn that observation into a claim
about a nonexistent authentication layer or execute a
destructive probe to make the review seem stronger.

## Focused reasoning steps

- Check that unexpected server errors do not disclose local
  paths or stack traces.
- Review only the changed surface and immediately connected
  boundaries.

## Evidence contract

A review receipt separates checked boundaries, demonstrated
issues, and untested threat assumptions.

## Scope boundary

Security review cannot grant new permissions or authorize
destructive probes.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### One search input, two different safeguards

A direct query contains both a quote and a literal underscore. The review
asks whether input can alter SQL structure and whether the underscore
follows the product's literal matching rule. These are related but distinct
claims; a single parameterized query does not automatically settle both.

Trace the value into the bound parameters and separately inspect LIKE
escaping. Then inspect sort and direction: those fragments cannot be
parameterized as ordinary values, so they rely on a closed expression map
and accepted enum. A safe search string does not certify every dynamic
identifier path.

Use harmless synthetic fixtures that discriminate literal punctuation from
arbitrary matches. Record source evidence and any executed negative request
without claiming an exploit or contacting external systems. The local app
has no authenticated tenancy model to certify, and permission boundaries
remain unchanged by the review task.

The modeled receipt lists the protected value path, allowed identifier path,
and remaining assumptions. It avoids a universal secure label and does not
add an external database driver or validation dependency to make the report
seem stronger. If a probe would be destructive, the handoff preserves that
unexecuted concern rather than bypassing restrictions.

### Task text that resembles markup

A synthetic task title contains markup-looking punctuation and appears in
both the table and a retained activity snapshot. The relevant trust boundary
is whether rendering interprets that content or treats it as text. The same
stored title can have several presentation consumers.

Inspect React interpolation in Tasks and Dashboard, accessible action
labels, and any helper that constructs HTML. Ordinary text rendering is a
meaningful safeguard, but it is not evidence of authentication,
authorization, or enterprise audit guarantees. The timeline's taskId can
become null after deletion without making its title executable or
untrustworthy as a snapshot.

The evidence packet should name actual sinks and distinguish source
inspection from a browser observation. Safe error translation is reviewed
separately so a database fault does not reveal SQL or local paths. Do not
reproduce sensitive diagnostics in the public handoff merely to prove that
exposure was considered.

The modeled outcome is a scoped rendering and error-boundary assessment. It
gives any finding a concrete trigger and consequence and leaves unsupported
threat assumptions visible. No real user incident, exploit execution,
credential access, or permission escalation is invented as part of this
workshop security narrative.
