# Build output needs causal interpretation

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2026-11-23.
Record: focused maintenance knowledge.

## Working distinction

The root build first runs the server TypeScript project, then
Vite. A failure before Vite is not evidence that the asset
bundler rejected the frontend.

## Source interpretation

start executes dist/backend/server.js and therefore depends on
fresh production output. An already existing dist directory may
come from an older source state.

## Discriminating evidence

The declared engine is Node 24.x. An older host that happens to
expose experimental node:sqlite can provide limited observations
but not a target-runtime certification.

## Overgeneralization to avoid

Classify a missing dependency or unsupported runtime before
editing imports. Do not lower strictness or engine requirements
merely to make the current machine appear green.

## Counterexample

The root typecheck and production server compilation are
different commands with related coverage. Record which completed
instead of assuming either one alone proves every declared build
stage succeeded.

## Reproduction boundary

A start process can appear responsive while serving output from
before the latest edit. Establish fresh build completion before
treating readiness as evidence about the current source
revision.

## Change implication

If the host runtime differs from Node 24, keep that fact
attached to successful observations as well as failures.
Compatibility cannot be certified by omitting the engine from a
receipt.

## Additional compatibility qualification

A dependency manifest pins the available toolchain, while a
diagnostic names the failing invocation. Check both before
assuming an unfamiliar warning requires a package upgrade
outside the maintenance scope.

## Trace capsule

- Entry: `src/backend/app.ts`
- Boundary: `Error boundary after /api routes`
- Inspection symbol: `createApp`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Identify the failing build half.
- Check output freshness.
- Record the active engine.

## Related canonical records

- [Decision rationale](../adr/001-native-sqlite.md).
- [Acceptance ledger](../specifications/error-states/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-interpret-build/SKILL.md).

## Residual boundary

No deployment guarantee follows from successful bundling.
Readiness still depends on the accepted scope, current
verification, unresolved findings, and whatever publication
authority the actual task provides.

## Modeled worked cases

### The browser is serving yesterday's successful output

A developer edits source and runs build, which fails during server
TypeScript compilation. dist still contains output from an earlier
successful run. Starting that output can produce a healthy-looking page that
lacks the new change. The visible page is not evidence that Vite ignored
current source.

The root command's stages and the process's actual served path matter. Check
the first causal diagnostic, completed exit result, and whether the frontend
bundling stage ran. Then associate the observed listener with the intended
output rather than any existing server that happens to answer the URL.

Do not delete broad directories, clear every cache, or terminate processes
by name as a first response. A bounded source or setup correction followed
by the same build command gives more reliable evidence. The declared runtime
belongs in the receipt, especially when native SQLite availability differs
from target support.

The modeled handoff says fresh output was unestablished until that chain is
verified. It does not claim a framework defect, successful deployment, or
performance regression from a stale page. Readiness is an additional
observation after a current build, not a replacement for the build result
itself.
