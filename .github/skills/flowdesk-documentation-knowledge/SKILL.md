---
name: flowdesk-documentation-knowledge
description: "Preserve the reason for a change without making stale history override current requirements."
---

# Maintain bounded decision knowledge

Synthetic history; past outcomes are modeled, not production
evidence.

## Selection

Relevant ADRs, feature packages, review receipts, and
docs/knowledge topics.

Consult for the matching boundary; this prose has no executable
helper.

## Technical inspection

### Check 1
Preserve the two explicit supersessions instead of editing old
rationale into current policy.

### Check 2
Date current source reconciliation separately from modeled
milestone history.

### Check 3
Owner blank normalization is a specific contract fact, not a
generic optional-field rule.

### Check 4
Project mutations do not currently populate recentActivity.

### Check 5
Link canonical acceptance rather than reproducing every scenario
in each genre.

### Check 6
Keep source-reading evidence distinct from executed test or
browser evidence.

## Additional contrasts

### Contrast 1
A copied test command is historical until it is actually rerun.

### Contrast 2
A source path named in a record is a discovery hint, not proof
it still exists.

## Boundary exercises

### Exercise 1
A copied acceptance scenario in six artifacts creates six future
disagreement points. Keep the canonical scenario in acceptance
and let specification, plan, summary, verification, and
decisions contribute their own genre-specific reasoning.

### Exercise 2
A current source correction should have its own observation
date. Updating a retrospective note to mention UUID identities
does not mean that a real historical workshop run produced the
current source or execution evidence.

## Focused reasoning steps

- Update the touched feature's summary and verification with
  actual evidence.
- Link observations to source paths and label synthetic examples
  explicitly.

## Evidence contract

A knowledge update distinguishes decision, rationale, evidence,
supersession, and current limitation.

## Scope boundary

Documentation cannot introduce product scope that the
authoritative request did not approve.

## Protocol owner

[Fourteen-stage guide](../../../AGENTS.md) defines role fallback and the shared repair ceiling.

## Modeled worked cases

### Correcting history without rewriting the past

A retrospective feature package says that clearing owner might send null.
Current source inspection establishes nonempty owner validation and
TaskForm's Unassigned normalization. The correction must not imply that a
real old workshop execution produced the current source or that an actual
incident occurred.

Date the compatibility observation separately from the fictional milestone.
Preserve useful original reasoning about omission, but replace the
inaccurate generic example with the concrete stored meaning. Acceptance owns
the scenario; verification owns current receipts; a summary explains
maintenance consequences instead of duplicating both paragraphs.

Inspect the shared declaration, validator, form submit, and any affected
links. Update only the relevant feature and focused owner note. If a
historical ADR remains valid, it needs no artificial supersession; if a
durable tradeoff genuinely changes, add a dated successor rather than
silently altering the old rationale.

The modeled curation handoff states what was read, what wording changed, and
what was not executed. It does not load or rewrite the entire corpus. This
preserves provenance while making the material useful for future
maintenance, without treating synthetic dates or polished narrative as
evidence of actual production behavior.

### One canonical acceptance ledger, several useful genres

A feature has specification, plan, acceptance, summary, verification, and
decisions artifacts. Copying the same five scenarios into all six makes
volume large but creates six places to disagree later. The documents should
contribute different reasoning, not identical content under unique headings.

Acceptance can own observable contrasts. Specification states scope and
current contract. Plan explains dependencies, decisions preserve tradeoffs,
verification describes evidence, and summary highlights maintenance lessons.
A relative link is preferable when another artifact already owns the exact
fact, especially for long process or provenance paragraphs.

Review duplicate logical segments after rejoining wrapped lines so
formatting cannot disguise reuse. Short source-trace capsules may overlap
when notes concern the same endpoint, but repeated narrative should have a
reason beyond filling a line or word target. Keep the requested file shapes
through substantive examples, not blank padding.

The modeled handoff removes copies while retaining each genre's independent
worked reasoning and navigation. It reports actual volume and shortfall
honestly. No challenge solution, optimized implementation prompt, executable
skill helper, or invented production outcome is introduced to make a smaller
but more useful corpus appear larger.
