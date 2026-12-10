# Workflow 10: Documentation

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use when a current change alters behavior descriptions, API
examples, source references, or verification interpretation.
Documentation must not silently become new product scope.

## Topic procedure

### Step 1
Identify the canonical owner of each fact. Acceptance owns
scenario expectations; decisions own tradeoffs; verification
owns receipts; summary explains maintenance consequences without
copying the other artifacts.

### Step 2
Check literal source references against the current files.
Directory-level hints can remain exploratory, but a mandatory
db.ts or controller reference must not claim a file that does
not exist.

### Step 3
Preserve public examples precisely: UUID-prefixed generated
identities coexist with numeric seed IDs, owner is nonempty
text, and settings or dashboard responses remain raw.

### Step 4
Date source reconciliation separately from fictional milestones.
Retrospective navigation links can point forward without
asserting that later behavior existed at an earlier real
release.

### Step 5
Prefer a relative link to canonical material over repeating a
long paragraph across many records. Keep each genre's own causal
explanation rather than cosmetic wording variation.

### Step 6
Review current requirements before updating history. Preserve
explicit supersession and mark unresolved evidence instead of
rewriting past rationale to make the present appear inevitable.

## Conditional handling

### Branch 1
If the change is only a clarified source reference, do not claim
new runtime functionality or executed validation beyond the
actual documentation checks.

### Branch 2
If an old example conflicts with current strict validation,
correct its compatibility note and retain the historical reason
for the superseded policy.

## Role and methods

- [knowledge-curator](../../.github/agents/knowledge-curator.agent.md).
- [flowdesk-documentation-knowledge](../../.github/skills/flowdesk-documentation-knowledge/SKILL.md).
- [flowdesk-naming](../../.github/skills/flowdesk-naming/SKILL.md).

## Exit evidence

The touched documentation is accurate, linked, nonduplicative,
and honest about model history versus current observation.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Reconciling an outdated identity example

A historical note suggests predicting the next task number after creation.
Current fixtures use deterministic numeric IDs, but runtime creation uses a
task prefix plus random UUID v4. The documentation workflow begins with that
exact discrepancy rather than rewriting the entire identity history or
changing source to match an old example.

Read generation, accepted ID syntax, returned envelopes, and the affected
test guidance. A seed reference to task-001 can remain correct if it is
explicitly tied to loaded fixtures. A creation journey should capture the
returned task ID. Neither fact implies a migration, account identifier, or
sequential allocation guarantee.

Update the canonical explanation and link dependent artifacts rather than
duplicate a long contract paragraph across every feature package. Keep
specification, acceptance, verification, decisions, plan, and summary genres
distinct. Correct only the records that carry the mistaken assumption;
adjacent documents need no cosmetic rewrite.

Date source reconciliation separately from the synthetic milestone. The old
narrative remains a workshop model, not evidence that real users or
incidents existed. A source read is not a terminal receipt, and an authored
example is not an executed request. Preserve these distinctions in the
verification wording.

The modeled handoff lists corrected assumptions, affected links, actual
format checks, and any remaining limitation. It reports documentation-only
scope without claiming application tests ran. No commit, publication,
challenge solution, or executable helper is introduced merely to make the
maintenance record appear more substantial.

### Reducing duplication while preserving navigation

Another documentation pass finds identical acceptance prose in a summary,
plan, and knowledge note. Replacing the copies with empty headings would
reduce words but lose useful guidance. The task is to retain differentiated
reasoning and canonical ownership, not optimize volume alone.

Acceptance owns observable contrasts. The plan explains dependency order,
summary states the maintenance lesson, and knowledge explains a reusable
distinction with a different concrete example. Relative links connect them.
A reader should understand what each artifact contributes without needing
all documents loaded simultaneously.

Audit logical segments after undoing physical wrapping, excluding headings
and frontmatter. Disclose short shared contract capsules where intentional.
Do not hide duplication by inserting the document name into a generic
paragraph or splitting the same text across more lines. A large nominal word
count is not evidence of substantive material.

Check every changed link through intended destinations, including
specification-package paths and skill names. Preserve coherent ADR
supersession direction and current product authority. If a statement
conflicts with inspected source, record the correction and its date rather
than silently fabricating a historical implementation outcome.

The modeled exit is a smaller or richer corpus with accurate counts and
honest reuse statistics. It explicitly accepts shortfall against a volume
aspiration when the alternative is padding. Documentation quality is judged
by reliable maintenance meaning, not by manufacturing production history,
unsupported capabilities, or repetitive process obligations.
