# Review 02: Project identity through a rename

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-07-31.
Record: tabletop review.

## Deliberation 1

The modeled data perspective objected to updating every task's project label
during a rename. That design duplicates a display fact and turns a small project
mutation into a potentially partial task rewrite. The architecture perspective
retained identity-based lookup and required consumer reconciliation to be reviewed
separately.

## Deliberation 2

The review also distinguished an editor showing proposed text from another view
showing the last saved label after rejection. Those views need not agree during a
failed draft. Forcing agreement by erasing the proposed name would make the
interface look consistent at the cost of losing user work.

## Evidence selected for a current rerun

- [Feature-specific contrasts](../specifications/project-editing/acceptance.md).
- [Observation design](../specifications/project-editing/verification.md).
- [Relevant inspection method](../../.github/skills/flowdesk-naming/SKILL.md).

## Perspective disposition

[Canonical independent-review obligations](../../AGENTS.md).

## Modeled worked cases

### Renaming a label without rewriting relationships

A hypothetical implementation updates a project card immediately after
rename but leaves task labels stale until navigation. The review does not
begin by changing project IDs or duplicating names into every task. Current
task relationships identify projects by stable ID, and displayed labels have
a separate refresh owner.

Trace ProjectForm's accepted callback, App revision, the project resource
used by Tasks, and label lookup. Keep a second same-name project in the
synthetic fixture so a name-based relationship repair would be exposed. A
title-looking label is not a unique identifier, and sort position is not a
persistent relationship either.

The server PATCH returns {project}; it does not create task activity. Adding
a timeline event to prove that rename happened would introduce unsupported
history behavior. Existing activity titles are task snapshots, not a feed of
every project label modification.

The useful observation compares the renamed project ID, associated task
projectId, current visible label, and untouched comparison project. If
browser capability is unavailable, the lower-layer response and relationship
can be checked while freshness remains unobserved. A screenshot from before
the refresh is not a completed interaction receipt.

The modeled handoff narrows any repair to the demonstrated freshness
boundary and preserves safe rejected-save recovery. It does not claim that a
real customer saw the issue or that a historical deployment fixed it. The
review's value is a reproducible identity-versus-label contrast with a clear
evidence limit, not a broad platform refactor.
