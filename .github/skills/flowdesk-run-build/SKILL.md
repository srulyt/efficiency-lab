---
name: flowdesk-run-build
description: "Establish that the changed application can produce its existing deployable output."
---

# Run the declared production build

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Root npm run build on the declared runtime and installed
lockfile-compatible dependencies.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
The build script executes server TypeScript compilation before
Vite.

### Check 2
A server compile failure can prevent the frontend build from
starting.

### Check 3
Use the declared Node 24 target when certifying runtime
compatibility.

### Check 4
An existing dist directory is not evidence of fresh output.

### Check 5
The start command consumes dist/backend/server.js.

### Check 6
Record the completed exit status instead of treating a dev
server's readiness as build success.

## Additional contrasts

### Contrast 1
A clean typecheck does not guarantee assets bundle.

### Contrast 2
A long-running dev server is not a completed production build.

## Boundary exercises

### Exercise 1
A previously generated backend file can let start run even when
the latest server compilation failed. A build receipt must
describe fresh command completion, not infer success from the
existence of runnable old output.

### Exercise 2
A warning about the Node engine may coexist with a successful
bundle on the current machine. Preserve both facts: observed
completion and the remaining lack of target-runtime verification
are not contradictory.

## Focused reasoning steps

- Distinguish a missing dependency from a source diagnostic.
- Inspect whether the expected output was freshly produced
  rather than left over.

## Evidence contract

A build receipt includes command, runtime, exit status, and the
meaningful diagnostic summary.

## Scope boundary

Building cannot authorize publishing or deploying the generated
output.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### A runnable old bundle after a new failure

The production build command stops in server TypeScript compilation, but
dist from an earlier run still exists. Starting the app can appear
successful because node executes the older dist/backend/server.js. Readiness
is therefore not evidence that the latest source built.

The build skill establishes command completion and output freshness before
interpreting startup. The root script compiles the server project before
Vite, so a compiler failure may mean no frontend bundle step ran at all. A
green development server is another distinct process and cannot replace
either result.

Inspect package.json and the actual causal diagnostic. Record working
directory, active Node runtime, command, and completed exit status. If the
failure is a missing package or environment prerequisite, identify it
without deleting source or lowering strict checks. Do not deploy or publish
any output merely because a directory is present.

The modeled handoff says production output was not freshly established and
preserves any partial evidence. It does not claim a code defect where the
environment is the blocker, nor a successful build where only old artifacts
ran. The next bounded action is tied to the first failing stage rather than
a broad speculative toolchain upgrade.

### Successful bundling on the wrong runtime

A host older than the declared Node 24 engine happens to expose native
SQLite and completes the build command. That observation is useful, but it
does not certify target-runtime compatibility. Ignoring the engine in the
receipt would make the evidence sound stronger than it is.

The tradeoff is honest partial verification versus changing the package
requirement to fit the machine. The latter would alter the project's
declared environment without a product need. A warning can coexist with
successful output; warnings and failures should retain their actual status
rather than being collapsed into one conclusion.

Read the engine declaration and record the executable version alongside
command results. Keep build, typecheck, test, and built startup as separate
receipts because they exercise different paths. The current authoring record
supplies no historical terminal log or benchmark and should not fabricate
one to make the example persuasive.

The modeled handoff accepts observed bundling with an explicit runtime
limitation and leaves certification unresolved. It asks the
release-readiness role to decide against the current task's evidence
requirement, not to infer authorization to install a new runtime, modify
scripts, or deploy. A truthful bounded limitation is more useful than an
artificially green environment claim.
