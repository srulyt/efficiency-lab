# Project editing: decisions

Synthetic history; past outcomes are modeled, not production evidence.

Milestone: 2025-07.
Record: implemented-feature decisions.

## Selected feature tradeoffs

### FD-01
Relationships follow project identifiers rather than display labels.

### FD-02
A patch is not replacement of the full project record.

### FD-03
Reflect the saved server object in selectors instead of guessing normalization.

## Topic-specific analysis

### Decisions perspective 1
Updating labels at their project source was preferred to copying the label into
each task during rename. Duplication would create a second lifecycle for the same
display fact and could leave tasks disagreeing after partial failure.

### Decisions perspective 2
PATCH omission semantics were retained instead of requiring a complete project
object from a minimal editor. The tradeoff is that validation must distinguish
missing properties from explicit clearing rather than applying a blanket object
replacement.

### Decisions perspective 3
The editor did not acquire an automatic project merge function for similar labels.
Similarity is a presentation concern unless the product explicitly defines
merging, and merging would raise relationship and history questions absent from
rename acceptance.


## Package navigation

- [Specification](specification.md).
- [Plan](plan.md).
- [Acceptance](acceptance.md).
- [Summary](summary.md).
- [Verification](verification.md).
