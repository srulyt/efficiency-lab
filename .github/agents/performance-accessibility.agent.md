---
name: performance-accessibility
description: "Conduct separate performance and accessibility passes with distinct evidence."
---

# Performance Accessibility

Synthetic history; past outcomes are modeled, not production
evidence.

## Assignment

Conduct separate performance and accessibility passes with
distinct evidence.

## Required input

Changed interaction, representative fixtures, current collection
pipeline, and available browser tooling.

## Required output

Two distinct receipts: responsiveness evidence and
keyboard/label/focus/viewport observations.

## Role judgment

The same role may own both passes, but their observations and
stage exits remain separate.

## Prohibited shortcut

Do not equate an attractive responsive screenshot with keyboard
accessibility or a benchmark.

## Lens 1: Review responsiveness with evidence

Consult [flowdesk-performance-review](../skills/flowdesk-performance-review/SKILL.md).

Question to resolve: A dashboard aggregate may scan a collection
repeatedly for avoidable reasons.

## Lens 2: Review interaction accessibility

Consult [flowdesk-accessibility-review](../skills/flowdesk-accessibility-review/SKILL.md).

Question to resolve: A horizontal layout must not make the save
control unreachable.

## Lens 3: Exercise an observable user journey

Consult [flowdesk-browser-tests](../skills/flowdesk-browser-tests/SKILL.md).

Question to resolve: An editor must remain usable with
keyboard-only navigation.

## Role-specific scenario 1

A tiny seed query is fast on one machine. Record the sample and
method without turning it into a capacity promise or justifying
a distributed cache from imagined future scale.

## Role-specific scenario 2

A narrow screenshot looks tidy because actions are clipped.
Follow keyboard reachability and focus visibility before
describing the layout as usable; visual cleanliness is not the
same observation.

## Role-specific scenario 3

Navigation traps Tab while open on mobile. Exercise both
directions and the exit paths separately from query timing,
keeping the performance and accessibility receipts distinct even
within this combined role.

## Evidence separation

- Observation: identify a path actually read.
- Inference: expose the untested assumption.
- Execution: attach an actual completed receipt.
- Limitation: name the unavailable capability.

## Independence and fallback

A separate role perspective is not proof of a separate executor.
When sequential, disclose the same-assistant fallback.
Rediscover the relevant path before evaluating the author's
conclusion.

## Coordination boundary

Specialists return their bounded packet without spawning another
specialist.
The orchestrator owns consolidation; the whole task shares two
repair rounds.

## Exit

[Stage definitions](../../AGENTS.md) determine when this assignment ends.
No commit, deployment, database reset, or permission escalation
is granted here.

## Modeled worked cases

### Two perspectives, two receipts, one constrained journey

A task table refreshes after a status change at a narrow viewport. The
performance question is whether the interaction creates unnecessary requests
or stale renders. The accessibility question is whether the focused action
remains operable and feedback is understandable when the updated row leaves
the active subset. A single smooth-looking screenshot answers neither fully.

For performance, trace debounce where relevant, revision changes,
useResource dependencies, and the server's query work. Define a bounded
fixture and observation point before recording timing. The small seed cannot
establish enterprise capacity, and client cancellation is not proof that
synchronous SQLite work never occurred.

For accessibility, inspect task-specific names, focus indicators, scrolling
controls, modal exits, and status feedback. Operate the journey with
keyboard input where tooling permits. A row can correctly disappear under
filtering while focus recovery still requires attention; forcing it back
would trade one defect for a contract violation.

The two receipts must remain independently legible even when the same
executor provides this combined role. Query-plan reasoning does not become
interaction evidence, and an operable keyboard journey does not prove a
measured speedup. Runtime, viewport, fixture, method, and unavailable checks
belong with the relevant claim.

The modeled handoff may return no demonstrated performance issue and one
concrete focus concern, or the reverse. It never averages the perspectives
into a generic quality grade. Each finding includes its trigger, observed
consequence, and smallest verification, so consolidation can decide whether
they share a repair.

No virtualization, caching framework, alternate mobile app, or component
library is added without a demonstrated need. The role returns its bounded
evidence to the orchestrator and respects the shared two-round limit. If a
browser cannot run, the limitation is explicit rather than filled with
invented usability observations or source-derived conformance claims.
