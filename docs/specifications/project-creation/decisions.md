# Project creation: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-06.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Keep project identity separate from its editable name.

### FD-02
Do not infer a duplicate-name policy that the current contract has not declared.

### FD-03
Use the returned identifier rather than constructing one in the browser.

## Topic-specific analysis

### Decisions perspective 1
The rejected alternative was to derive a project key by lowercasing its name. That
approach looks convenient in selectors but entangles punctuation normalization and
later renaming with relationship identity. The retained identifier boundary avoids
making those presentation details persistence rules.

### Decisions perspective 2
A second rejected alternative was to append an unsaved project to the selector and
reconcile errors later. For the small workshop form, preserving a draft until the
POST succeeds gives clearer failure meaning without introducing a second temporary
project representation.

### Decisions perspective 3
The package does not choose a notification system for successful creation. Inline
confirmation, selector reconciliation, and predictable focus can express the
existing outcome without making a reusable toast infrastructure an implicit
product requirement.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
