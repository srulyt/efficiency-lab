# Review 03: Archival preserves task relationships

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-08-28.
Record: tabletop review.

## Deliberation 1

The modeled discussion initially conflated hiding a project option with making its
record unavailable. The data perspective separated active-choice policy from
preserved relationships and asked for a task linked to the archived project to
remain readable through the established path.

## Deliberation 2

No participant in this synthetic deliberation gained authority to define
restoration or permanent deletion. The review deliberately left those ideas
outside the disposition, because resolving an archive visibility concern should
not quietly introduce a destructive lifecycle.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/project-archival/acceptance.md).
- [Observation design](../specifications/project-archival/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-architecture-review/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Reviewing the retained-assignment exception

A proposed archived-project predicate is moved into a shared project query
so all callers receive only active groups. The change looks tidy and keeps
default project cards uncluttered. It also removes archived groups from the
task filter and can make an existing archived assignment impossible to
represent in the editor.

Rediscover project listing consumers independently. Projects has an
active-card default; Tasks includes archived projects for filtering;
TaskForm offers active choices plus the current relationship. Those
differences encode accepted journeys, not accidental duplication that can
safely be collapsed by one global predicate.

At persistence, compare creation into an archived project, moving a
different task into it, and retaining the existing assignment during another
edit. checkAssignment distinguishes them. A review test covering only the
first rejected case would not protect the retained-edit exception or
historical visibility.

The modeled finding, if the proposed predicate actually affects these
callers, names hidden work and blocked maintenance as concrete consequences.
It recommends keeping filtering where its meaning belongs and adds only the
smallest contrasting fixture. No project DELETE, cascade, restoration flow,
or permission model is inferred.

Disposition remains conditional on the real diff and observation. The
authored case supplies a review method, not proof that current source
contains this defect. The final receipt should distinguish source-inspected
compatibility from executed browser visibility and safe API rejection, with
unresolved gaps returned to the shared finite consolidation process.
