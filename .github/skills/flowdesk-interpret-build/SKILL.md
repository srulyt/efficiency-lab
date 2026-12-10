---
name: flowdesk-interpret-build
description: "Separate source regressions, environment failures, and stale artifacts before proposing repairs."
---

# Interpret build evidence

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

TypeScript diagnostics, Vite bundling output, backend
compilation, and runtime mismatch messages.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Identify which half of the chained build emitted the first
causal failure.

### Check 2
A missing package differs from a source import that names the
wrong module.

### Check 3
A runtime engine mismatch remains a limitation even if a command
happens to complete.

### Check 4
Do not remove strict compiler checks to shrink the diagnostic
list.

### Check 5
Compare fresh output with the changed source rather than relying
on directory existence.

### Check 6
A diagnosis should state what remains untested after the
proposed bounded repair.

## Additional contrasts

### Contrast 1
A warning count is not a defect count.

### Contrast 2
A generated artifact timestamp is weaker evidence than a
successful fresh build.

## Boundary exercises

### Exercise 1
If TypeScript stops before Vite begins, diagnose the first
compiler error and its immediate dependency. Editing asset paths
because the overall command is called build would be an
unsupported causal leap.

### Exercise 2
If an import is unresolved, check installation state and the
actual manifest before renaming files. The same symptom can
arise from absent dependencies or a source typo, and those
require different bounded repairs.

## Focused reasoning steps

- Check whether a dependency or runtime prerequisite is missing.
- Propose the smallest relevant repair and rerun the same build
  command.

## Evidence contract

A diagnostic ledger separates symptom, likely cause, evidence,
repair, and rerun result.

## Scope boundary

Interpretation must not be reported as an executed repair.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### The first compiler diagnostic owns the investigation

A build emits several downstream errors after a shared type export changes.
The visible failure count is large, but the first causal mismatch may be one
import or altered public field. Treating every message as a separate defect
would inflate both repair scope and remediation rounds.

Read the root command to identify which stage produced the output. If server
compilation stopped, Vite may not have begun. Associate the first diagnostic
with the changed declaration and immediate consumers before touching asset
paths, dependency versions, or unrelated components. A shorter log is not
the goal if correctness was merely suppressed.

Evidence includes the exact diagnostic, its source location, the relevant
diff, and whether required dependencies are installed. Compare a missing
module caused by absent installation with a misspelled import; the symptoms
can look similar but require different actions. Never hide the mismatch with
any or an ignored compiler directive solely to obtain completion.

The modeled handoff proposes one bounded repair and reruns the same command
after it. It records remaining warnings and blocked stages separately. The
interpretation is not reported as an executed fix until the source change
and rerun actually occur, and no historical build success is inherited from
another record.

### When an asset-looking error is really stale output

A reviewer sees the built app load an older interface and assumes Vite
ignored a stylesheet change. The preceding build actually failed before
bundling, leaving prior output intact. The browser observation is real, but
the proposed asset-cache explanation has not been established.

The reasoning starts with build receipt and output freshness rather than
clearing arbitrary caches or changing filenames. The root build is a
sequence, and start consumes generated server output. A stale directory can
make a later process look healthy while saying nothing about the edited
source.

Inspect command completion, which stage ran, and the path served by the
current process. If readiness was checked against a different running
helper, record that mismatch instead of terminating broad process groups.
Only processes owned for this bounded check may be managed, and no personal
data reset is relevant to asset freshness.

The modeled handoff reclassifies the issue as unestablished fresh build
evidence and names the first required rerun after the causal prerequisite is
repaired. It avoids claiming a Vite defect, a performance improvement, or a
successful deployment. This preserves a clear chain from source revision to
generated output to the actual process being observed.
