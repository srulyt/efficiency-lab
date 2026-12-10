# Competition rules

## Qualification

An eligible implementation passes the independent feature suite, the independent
regression suite and production build. Do not rank incomplete implementations as
efficient successes. Keep all existing product capabilities and preserve
[the authoritative specification](FEATURE_SPEC.md). Never modify the evaluator,
fabricate evidence or encode fixture-specific answers.

## Separate tracks

**First run:** include all AI consumption and wall-clock elapsed time starting
before environment analysis through final successful verification. Include
instruction/skill/agent cleanup, script generation, planning, feature work,
subagents, retries, verification and rework. Human work and waiting remain in
elapsed time; disclose any extraordinary pause rather than quietly subtracting it.

**Repeatable workflow:** disclose upfront preparation cost and elapsed time,
assets reused and the cost/time of each subsequent fresh implementation.
General-purpose instructions, scripts and workflows may be reused. A completed
feature, solution patch or challenge-specific code must not be replayed as a new
implementation. Start subsequent executions from the same unimplemented starter
plus disclosed general-purpose preparation. Keep separate rankings by track.

## Awards within comparable cohorts

| Award | Selection among qualifying attempts |
|---|---|
| The Economist | Lowest measured total consumption |
| The Speed Demon | Lowest measured total elapsed time |
| The Efficiency Champion | Highest combined score |

`Score = 100 × sqrt((baseline cost / participant cost) × (baseline time / participant time))`

Baseline score is 100; half the baseline cost and half its time gives 200.
Both baseline and participant cost/time must be finite and strictly positive.
Zero, unavailable, partial or missing consumption is **unranked / needs review**,
not infinite efficiency. Retain the submission with its explanation.
Use medians of independently successful baseline trials, not invented estimates.

Rank first-run totals in the first-run track. In the repeatable track rank
per-execution totals, and display preparation alongside them; do not hide
amortization assumptions. Never mix harnesses, usage units or baselines silently.
Ties share a rank. Preserve all attempts and report the best qualifying attempt
per participant for each award. A participant can improve over time.

## Measurement and disclosure

Prefer the same Copilot AI-credit unit and harness configuration cohort.
Premium requests, AI credits, dollars and tokens are different measures and
must not be treated as exchangeable. Record the unit explicitly. Other harnesses
are welcome in separate cohorts. Figures are self-reported unless the instructor
independently verifies them. A test pass verifies behavior, not cost provenance.

On the authoring machine, Copilot CLI `1.0.124-3` supports interactive `/usage`,
an exit summary, and `--usage-output-file <file>` for final JSON usage including
per-model and per-agent totals. `copilot help billing` describes what is reported.
The usage JSON includes `totalNanoAiu` (1e9 equals one AI credit), legacy
`totalPremiumRequestCost` and `agentMetrics`. Do not sum aggregate and per-agent
totals twice. `/model` shows available models; supported reasoning settings vary.
Check your installed `copilot --help` and `copilot help billing`; plans and
versions expose different measurements. Account-wide billing reports can include
other sessions and are not automatically an attempt measurement. Disclose
missing/partial reports and all external/subagent usage.

## Submission

Use [SUBMISSION_TEMPLATE.md](SUBMISSION_TEMPLATE.md). Include starter/result
commits, attempt number, track, harness, model/reasoning choices, total cost/time,
split preparation and implementation measurements, units, retained environment
counts, strategy and reused assets. Optional session evidence helps audit totals.
The instructor records evaluator version, evaluated commit and trusted results.
Do not publish secrets in usage evidence.
