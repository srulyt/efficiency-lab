---
name: flowdesk-architecture-review
description: "Evaluate boundary placement before a local edit hardens into a new dependency."
---

# Assess architectural fit

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Shared types, frontend request boundaries, Express route
composition, and SQLite ownership.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The database class is the existing persistence seam; a component
is not a query owner.

### Check 2
Shared declarations export values and types without depending on
Express or React.

### Check 3
Routes delegate to strict validators and database methods rather
than storing component state.

### Check 4
Use an ADR only for a durable boundary tradeoff, not every local
variable choice.

### Check 5
A full-form browser PATCH does not justify removing omission
support from the API.

### Check 6
Compare an actual alternative with the present small
application, not an imagined enterprise topology.

## Additional contrasts

### Contrast 1
A dashboard aggregate may share a predicate without sharing
transport code.

### Contrast 2
An accepted ADR can be superseded without rewriting its
historical text.

## Boundary exercises

### Exercise 1
A request helper can centralize safe failure parsing without
understanding project lifecycle. Putting archive assignment
policy there would couple transport mechanics to a database
invariant and make nonbrowser callers behave differently.

### Exercise 2
A task-specific mutation and its activity snapshot share a
persistence boundary. A dashboard card should consume that
result rather than becoming responsible for recording history
whenever it happens to render.

## Focused reasoning steps

- Evaluate one realistic alternative and describe its tradeoff.
- State whether a new abstraction reduces demonstrated
  duplication or only predicts it.

## Evidence contract

An assessment names a boundary, a feasible alternative, and the
reason the chosen location fits.

## Scope boundary

Architecture review may recommend an ADR; it does not expand the
current product requirement.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Who owns the archived-project exception?

An existing task belongs to an archived project and needs a title
correction. A proposed frontend helper rejects every archived project before
submitting, which seems consistent with preventing new assignments. However,
checkAssignment deliberately allows the existing relationship to remain
while other fields change.

The invariant belongs at the backend assignment boundary because direct
callers also need the rule. TaskForm's assignable list mirrors active
projects plus the edited task's current project for usability; it does not
replace server enforcement. Moving the rule exclusively into the select
would leave direct requests unconstrained and make the two callers disagree.

Compare a blanket archive prohibition with the current retained-assignment
exception using two tasks: one already in the archived group, one in an
active group. The first can retain its relationship; the second cannot move
into the archived group. A single fixture cannot distinguish these policies.
Inspect the existingProjectId argument and its callers as the decisive
evidence.

The modeled assessment retains backend ownership and documents the frontend
as a compatible presentation. It hands off a precise two-sided regression
design rather than a new lifecycle service. Restoration and permanent
project deletion remain outside the decision, because neither is necessary
to preserve an already implemented edit.

### A transport abstraction that knows too much

A proposal would make request automatically unwrap every JSON response and
record a recent activity item after each successful mutation. It appears to
reduce caller code, but it combines transport representation with domain
history and assumes that all successful operations return the same envelope.

The current system contradicts both assumptions. Projects and tasks have
named envelopes; settings and dashboard are raw; task DELETE is bodyless.
Only task persistence methods write activity, and those writes share a
transaction with the mutation. A browser-side activity side effect would not
cover direct callers and could disagree after failure.

The alternative is a narrower helper for fetch mechanics and safe error
parsing, with explicit call-site response types and domain recording
retained in persistence. Inspect request's 204 branch, route response
shapes, and createTask/updateTask/deleteTask transactions. An attractive
generic API is not evidence that these differences should disappear.

The modeled architecture handoff rejects the combined abstraction while
leaving ordinary transport reuse intact. It records that removing a few
explicit type arguments would cost contract clarity and atomic history. No
new framework, generic repository layer, or cross-resource event bus is
justified by this local convenience proposal.
