# Review 12: Project filtering after label changes

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2026-05-28.
Record: tabletop review.

## Deliberation 1

The modeled reviewer renamed the selected project in the thought experiment and
asked which part of local state should change. The intended grouping follows the
identifier while the option label follows project data; replacing the selected
identity with display text was rejected.

## Deliberation 2

An archived option raised a separate question, but the review did not use it to
authorize task reassignment. It required the current selector policy to be
identified and kept preservation of stored relationships distinct from
active-option visibility.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/project-filter/acceptance.md).
- [Observation design](../specifications/project-filter/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-react-state/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Archived context must remain selectable for existing work

A reviewer proposes reusing Projects' active-card collection directly as the
task filter options. That removes archived projects from the selector even
though their tasks remain valid records. The screen may then show preserved
work with no way to narrow to its project through the existing control.

Inspect the separate project consumers and the include-archived request used
for task context. Project archival means preventing new assignment while
retaining existing relationships and global grouping. It does not authorize
hiding all archived work from every discovery surface.

A discriminating fixture includes an archived group with one task and an
active group with a same-title task. Selecting the archived group should
identify its task by relationship, not name. Clearing only the project
selection should leave priority and search conditions intact; explicit Clear
filters has a different reset scope.

The modeled finding names the lost discovery path if the proposed reuse
actually changes options. It asks for a small consumer correction, not a
project lifecycle service or restoration feature. API predicate behavior and
browser option availability need their own observations; one does not
automatically prove the other.

The final packet preserves identity and current scope while labeling
unexecuted interaction checks. It does not fabricate a user incident or
claim all archived-project behavior was reviewed. A bounded review can
protect historical context without demanding that every screen display
archived cards by default.
