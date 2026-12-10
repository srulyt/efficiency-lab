# Review 01: Project creation feedback and input retention

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-06-26.
Record: tabletop review.

## Deliberation 1

The modeled product perspective challenged a form that closed after any completed
request: finishing a request is not the same as accepting a project. The frontend
perspective distinguished pending termination from success and retained the draft
on rejection. The resulting review criterion is the preservation of useful intent,
not the presence of a particular toast component.

## Deliberation 2

A second question concerned duplicate labels. The review did not invent a
uniqueness guarantee merely to simplify a selector example. Instead, it required
stable identity and clear rendering while leaving any actual name restriction to
current validation and product authority.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/project-creation/acceptance.md).
- [Observation design](../specifications/project-creation/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-forms/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Boundary review of a deceptively simple name field

The modeled review starts with a proposed cleanup that removes ProjectForm's
trim because the API also trims. The immediate visible behavior is a
whitespace-only name. The browser currently prevents that draft from
becoming a meaningful creation, while the strict server remains
authoritative for direct callers. Removing one guard changes feedback even
if persistence stays safe.

Inspect the form's actual submit, project schema, POST route, and
createProject response. The public creation result is 201 with {project} and
a generated project-prefixed UUID. Deterministic project-001 belongs to a
seed fixture, so the review should not endorse a test that predicts the next
number.

The interesting compatibility difference is client name length versus server
maximum. It should be described accurately rather than silently unified as
an unrelated part of trimming cleanup. A direct API example can accept a
value the current browser does not permit typing; that is a known boundary
difference, not proof of corruption.

The review proposes one whitespace feedback contrast and one populated
creation assertion with returned identity. It does not demand a new form
library, global name uniqueness, or account-level validation. Error recovery
should preserve the description draft and release busy state if the server
rejects.

The modeled disposition separates any behavioral finding from optional
naming advice and current-source qualifications. No actual request was
executed by writing this case. The handoff asks for the smallest relevant
evidence and retains the broader independent-review obligations without
inflating a simple creation path into an enterprise provisioning workflow.
