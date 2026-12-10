# Workflow 08: Performance review

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use for an independent responsiveness assessment of the changed
interaction. The forty-task seed is functional data, not a
production capacity benchmark.

## Topic procedure

### Step 1
Trace input through debounce, request lifecycle, synchronous
query work, response, and render. Locate repeated work before
selecting a cache or memoization strategy.

### Step 2
State sample size, method, and conditions before recording any
duration. If timing is absent, keep the concern qualitative and
do not invent improvement percentages.

### Step 3
Inspect query predicates, sort mappings, and relevant indexes
against the actual access pattern. An index name alone does not
demonstrate a faster result.

### Step 4
Check redundant requests and obsolete result handling.
useResource cancellation and revision-driven refresh have
different purposes and should not become competing state owners.

### Step 5
Verify unchanged outputs before comparing speed. A faster search
that ignores a supported field or mishandles literal wildcards
is not an improvement.

### Step 6
Return a local recommendation proportionate to the measured
problem. Avoid a new service, pagination contract, or
virtualization layer based only on imagined future scale.

## Conditional handling

### Branch 1
If a tiny sample is too noisy for timing, report that
uncertainty and use bounded source or query-plan reasoning
without extrapolating capacity.

### Branch 2
If a repair changes a query boundary, rerun the affected
semantic checks as well as the measurement; performance evidence
never overrides product correctness.

## Role and methods

- [performance-accessibility](../../.github/agents/performance-accessibility.agent.md).
- [flowdesk-performance-review](../../.github/skills/flowdesk-performance-review/SKILL.md).
- [flowdesk-sql-queries](../../.github/skills/flowdesk-sql-queries/SKILL.md).

## Exit evidence

A separate performance receipt states the investigated work,
method, evidence, uncertainty, and behavior-preservation checks.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Checking work introduced by a refresh change

A change increments App revision after accepted task writes. The performance
question is whether it introduces repeated unnecessary requests or expensive
rendering, not whether the small app should be converted to a distributed
architecture. The initial hypothesis identifies the changed event and
observable work before measuring.

Trace which mounted resources depend on revision, how query strings are
constructed, and how useResource cleans up. Obsolete response guards protect
ownership, while server-side filtering and debounce affect different
portions of work. An aborted client request is not proof that synchronous
SQLite processing never began.

Choose a bounded synthetic fixture and a declared observation point. Count
or time the relevant work with the existing tools, retain output
correctness, and distinguish warm-up or sample noise from a repeatable
difference. Do not publish a precise percentage from one short run or infer
enterprise capacity from forty seed tasks.

Compare the simplest correction with cache or store proposals only after a
cause is demonstrated. A cache introduces invalidation and stale-data
responsibilities; virtualization changes focus and row semantics. Neither is
free performance just because it reduces visible DOM or repeated fetch code
in a diagram.

The modeled handoff includes method, sample, actual observations, and
limitations, even if the outcome is no demonstrated issue. Code and
accessibility review still evaluate their own consequences. A faster wrong
subset is not an improvement, and an unmeasured recommendation remains a
hypothesis rather than a completed optimization.

### A dashboard query with empty and archived groups

A second scenario investigates a reported slow dashboard without assuming
that the aggregate is the cause. The projection includes global counts,
grouped projects including empty/archived groups, and the latest ten task
activity snapshots. A proposed shortcut drops groups and appears faster
because it returns less accepted information.

Establish the same output contract before comparing alternatives. Inspect
COUNT(t.id), left-join behavior, recent-activity limit/order, and the
clock-bound overdue predicate. Use a fixture large enough for the local
hypothesis but still bounded and synthetic. State its shape so another
reviewer can reproduce the comparison.

Query-plan inspection may identify repeated scans or ordering work, but it
does not itself measure browser responsiveness. Likewise, a fast server
response does not prove a clipped or blocked interface usable. Keep
measurement layers separate and do not treat a small timing difference as
causal without repeatability.

If no bottleneck is demonstrated, retain the straightforward native SQLite
query and record why. Do not add indexes unrelated to the access path,
external drivers, background polling, or a reporting service as speculative
insurance. The workflow prioritizes explainable work and preserved semantics
over architectural novelty.

The modeled exit reports a bounded performance assessment with any
recommended next measurement. It does not fabricate baseline numbers or
claim an implemented speedup from source inspection. Any repair follows the
shared finite consolidation path and receives final correctness verification
against the complete accepted projection.
