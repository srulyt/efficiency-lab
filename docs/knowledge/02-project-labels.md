# Project labels are not relationships

Synthetic history; past outcomes are modeled, not production
evidence.

Milestone: 2025-08-01.
Record: focused maintenance knowledge.

## Working distinction

A project has an immutable relationship identity and mutable
presentation. The current frontend constructs a map from project
identifiers to names, so a refreshed project collection can
update task labels without rewriting tasks.

## Source interpretation

The important rename fixture has two projects and a task in
each. One project alone cannot expose a selector that falls back
to its first option after the label changes.

## Discriminating evidence

Similar names are plausible data, not evidence that projects
should merge. There is no uniqueness constraint on the current
project name column, and no merge operation follows from editing
a label.

## Overgeneralization to avoid

A stale label and a broken relationship have different repairs.
Trace the project resource revision before considering a data
rewrite.

## Counterexample

After a rename, first compare the selected identifier before
comparing row text. A stale display and an unintended selection
change can look similar, but only one requires investigating
relationship ownership.

## Reproduction boundary

A project description can change alongside its name without
requiring task writes. If a proposed repair touches every task,
ask which accepted relationship or snapshot actually needs that
mutation.

## Change implication

Two projects with the same readable label remain distinct
choices at the data boundary. Accessible presentation may need
context, but choosing to merge their records would be a separate
product decision.

## Trace capsule

- Entry: `src/frontend/forms.tsx`
- Boundary: `PATCH /api/projects/:id`
- Inspection symbol: `updateProject`
- Source reconciliation: 2026-12-10
- Test execution: not inferred from reading

## Focused reader checklist

- Track selected project identity.
- Refresh name resolution.
- Contrast a second project.

## Related canonical records

- [Decision rationale](../adr/002-project-identity.md).
- [Acceptance ledger](../specifications/project-editing/acceptance.md).
- [Focused method](../../.github/skills/flowdesk-naming/SKILL.md).

## Residual boundary

No merge or duplicate-name rejection is established here.
Similar readable labels remain compatible with distinct project
identities until a current requirement explicitly changes that
relationship policy.

## Modeled worked cases

### Two projects with the same readable name

Two fictional projects share a visible name, but only one owns the task
being edited. A rename changes that project's label while the task projectId
remains stable. Rebuilding the relationship by matching the new name would
be ambiguous and could silently attach the task to the other group.

Inspect Projects, ProjectForm's accepted response, task rendering's project
lookup, and the task project selector. The displayed string can change
independently of the identity used in routes and storage. A sorted card
position or readable label is therefore not a safe relationship key.

A discriminating observation retains both project IDs, renames one, and
reads the task relationship afterward. It also checks the other project's
label. The dashboard may display the new current name while old
task-activity snapshots retain their own title content; no project rename
event is implied.

The modeled handoff recommends identity-based assertions with readable
context, not a uniqueness constraint on names that the product never
requested. If refreshed labels lag, trace revision and source ownership
before changing database relationships. This keeps a presentation freshness
issue from becoming a migration or a fabricated claim that project naming
identifies accounts, tenants, or globally unique resources.
