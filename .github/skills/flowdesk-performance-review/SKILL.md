---
name: flowdesk-performance-review
description: "Find avoidable work in the changed path while keeping measurement claims honest."
---

# Review responsiveness with evidence

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Task filtering/sorting, dashboard aggregation, request
lifecycles, and SQLite query behavior.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The current task order is computed in SQLite, not a browser
sorting loop.

### Check 2
Search debounce changes request frequency, not the server's
accepted query meaning.

### Check 3
useResource cancellation prevents obsolete results from becoming
current display state.

### Check 4
Native synchronous queries occupy the request thread; quantify
actual work before proposing a service split.

### Check 5
Seed volume is forty tasks, not a production-scale benchmark.

### Check 6
Report fixture size, method, and uncertainty before claiming any
measured speedup.

## Additional contrasts

### Contrast 1
A dashboard aggregate may scan a collection repeatedly for
avoidable reasons.

### Contrast 2
A tiny fixture cannot establish a capacity guarantee.

## Boundary exercises

### Exercise 1
The forty-task seed is adequate for functional contrasts but
weak evidence of capacity. A timing claim needs its sample size
and method, and cannot be extrapolated to a production workload
that this workshop never observed.

### Exercise 2
A proposed client cache may duplicate the revision-driven server
state and introduce stale display. Establish the measured source
of repeated work before adding a second ownership mechanism
under a performance label.

## Focused reasoning steps

- Record a measurement method before claiming an improvement.
- Compare behavior and output before comparing duration.

## Evidence contract

A measurement note states sample size, method, baseline,
comparison, and uncertainty.

## Scope boundary

Performance review must preserve API and accessibility behavior.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Measuring work rather than inventing scale

A reviewer sees a task list and proposes virtualization, remote caching, and
a separate search service. The actual seed contains forty tasks, filtering
and ordering occur in SQLite, and the browser debounces search. None of
those facts establishes a production bottleneck or a capacity guarantee.

Start with the changed interaction's work: input settling, requests issued,
synchronous query cost, and render behavior. A duplicate request caused by
unstable ownership is a different problem from scanning a large table.
Adding a cache before tracing can introduce stale state and another
invalidation responsibility without reducing the demonstrated cause.

State a bounded fixture size and measurement method before comparing
duration. Verify unchanged results, including literal search punctuation and
combined predicates. Query-plan evidence can support a local hypothesis, but
it is not interchangeable with end-to-end browser timing. A tiny sample's
noise must remain explicit rather than converted into a precise percentage.

The modeled handoff recommends only the measured local change, if any, and
records uncertainty. It does not promise enterprise throughput or add
pagination under a performance label. Functional correctness and
accessibility remain separate checks, so a faster response that returns the
wrong subset is not counted as an improvement.

### Request cancellation versus hidden repeated work

A user extends a search phrase quickly and notices brief updating feedback.
useDebounced reduces request frequency, while useResource aborts obsolete
reads and guards display ownership. An aborted client request does not prove
that the server performed no synchronous work before cancellation.

The performance question should therefore identify what is being measured:
outgoing requests, completed server queries, stale renders, or perceived
interaction delay. These metrics have different observation points.
Increasing the debounce blindly may reduce requests while making the
interface feel slower, and adding polling would create unrelated repeated
work.

Inspect effect dependencies, query string stability, debounce cleanup, and
the actual database path. Use distinguishable results to ensure the newest
phrase owns the display before timing it. Avoid claiming a numeric speedup
from source reading alone or treating a cancellation log as proof of
database savings.

The modeled handoff separates correctness of response ownership from
responsiveness evidence. It may propose a bounded measurement but leaves it
unexecuted when tooling is absent. This keeps the recommendation
proportionate to the existing small app and avoids using an optimization
narrative to justify new infrastructure, hidden retries, or a second mutable
result cache.
