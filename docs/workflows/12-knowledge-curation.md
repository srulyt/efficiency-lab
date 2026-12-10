# Workflow 12: Knowledge curation

Synthetic history; past outcomes are modeled, not production
evidence.

Natural-language procedure; not executable automation.

## Entry

Use to select relevant history before implementation and
preserve bounded new knowledge afterward. The corpus is an
indexable memory, not a mandatory all-at-once context dump.

## Topic procedure

### Step 1
Choose one feature package, an applicable accepted ADR, and at
most two focused notes. Expand only when source evidence
identifies another relevant boundary.

### Step 2
Check dates and supersession before applying a preference.
Global interface state and permissive unknown fields have
explicit accepted successors.

### Step 3
Distinguish a durable decision, a transient observation, and a
verification receipt. Store each with its own authority instead
of combining them into an authoritative-looking narrative.

### Step 4
When a tradeoff changes, retain the old rationale and add a
dated successor. Update links in both directions where
supersession is explicit.

### Step 5
Curate only the touched feature and related note after the final
check. State actual evidence and uncertainty without copying
logs, every acceptance case, or the whole source map.

### Step 6
Prepare a concise handback that can be acted on without
reopening the complete corpus. A commit-message draft may
summarize scope but grants no permission to create a commit.

## Conditional handling

### Branch 1
If current source contradicts a historical path, preserve the
discrepancy as a compatibility correction, not proof that the
old workshop event really occurred.

### Branch 2
If no further repair is allowed, retain the unresolved finding
and next decision in knowledge instead of writing a reassuring
but unsupported completion summary.

## Role and methods

- [knowledge-curator](../../.github/agents/knowledge-curator.agent.md).
- [flowdesk-documentation-knowledge](../../.github/skills/flowdesk-documentation-knowledge/SKILL.md).
- [flowdesk-commit-messages](../../.github/skills/flowdesk-commit-messages/SKILL.md).

## Exit evidence

A small linked knowledge update preserves decision evolution,
current evidence, and remaining uncertainty.

## Protocol reference

[Stage ownership and final verification](../../AGENTS.md).

## Modeled worked cases

### Keeping supersession directional and useful

A reader discovers an early ADR favoring broad global state and a later
centralized-preferences decision. The curation workflow must preserve the
evolution without allowing the earlier preference to masquerade as current
authority. Both records have value if their relationship and current scope
are explicit.

Read the accepted successor and the actual App/Tasks ownership. Saved
preferences are centralized as accepted persistence, while transient
controls remain local after initialization. This is not equivalent to moving
every draft and filter into a global store, and the distinction should not
disappear behind a short superseded label.

Update navigation and related knowledge so readers can find the successor
from the earlier record and understand which rationale changed. Do not
delete the old decision, reverse the arrow, or rewrite its date as though
the later design existed first. Current-source compatibility observations
receive their own date.

The worked example concerns an already implemented settings journey: save
preferences, remount Tasks, then make a temporary local choice. Acceptance
and verification retain their canonical roles. The curator links them rather
than copying all scenarios into each ADR. No actual historical execution or
production migration is claimed.

The modeled handoff identifies supersession direction, preserved historical
rationale, current meaning, and unexecuted observations. It stops after
affected records and links are coherent. This is knowledge maintenance, not
permission to enforce an obsolete architecture preference through source
edits or to reopen unrelated decisions for stylistic consistency.

### Closing a bounded review with unresolved evidence

A maintenance slice ends after two repair rounds with its API regression
resolved but a required keyboard journey unavailable. Knowledge curation
should make the limitation discoverable without writing the same alarming
paragraph into every document or implying that implementation was never
attempted.

Verification records the actual command scope, results, runtime, and missing
browser observation. Summary explains why the unresolved journey matters.
The focused responsive-focus note can link to the specific receipt if it
adds a reusable distinction. Acceptance remains the desired behavior and
must not be marked executed simply because it is clearly written.

Distinguish a required unresolved defect from an unexecuted observation and
from optional future hardening. They imply different next decisions. The
curator preserves the orchestrator's disposition rather than granting
approval, assigning a new private repair budget, or silently converting an
optional idea into mandatory instructions.

Check relative links, intended paths, source names, and prose duplication. A
synthetic milestone can refer retrospectively to later compatibility notes
when that compilation context is clear. It cannot be used to claim real
users, incidents, release dates, or elapsed engineering time that no
evidence supports.

The modeled final knowledge packet is compact but durable: what changed,
what is known, what remains, where evidence lives, and who needs the next
decision in the task context. It does not append a challenge implementation
plan or optimized prompt. Curation ends when the record is accurate and
navigable, not when every uncertainty has been padded away.
