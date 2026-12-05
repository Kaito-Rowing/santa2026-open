# Research methodology

[Home](../README.md) · [Architecture](architecture.md) · [Demo](../demo/README.md)

An optimization experiment should establish more than whether a candidate appears promising. It should distinguish correctness, objective quality, comparison conditions and the source of evidence.

## Evaluation contract

- **Correctness first.** A candidate must satisfy the applicable problem constraints. An intermediate metric is not a substitute for validity of the final artifact.
- **Matched comparison.** Algorithm variants are compared on the same evaluation set and under comparable resource and time conditions where appropriate. Incomplete or incompatible observations should not be treated as directly comparable.
- **Objective direction.** For the competition, lower instruction counts are better. For the unrelated demo, lower synthetic cost is better.
- **Independent checking.** Recompute the candidate's result with an independent checking path instead of trusting its claimed metric.
- **Strict promotion.** A valid candidate that merely matches the current accepted result is not a strict improvement.

## Observability and provenance

The private research dashboards distinguish several kinds of evidence: experimental comparisons, evolution lineage, candidate outcomes, resource observations and externally accepted competition results. These are distinct measurements with different scopes. An internal experiment improvement does not by itself establish a leaderboard improvement.

| Observation | Question it answers | Interpretation limit |
| --- | --- | --- |
| Matched parent/candidate evaluation | Did the candidate improve under the compared conditions? | Not automatically evidence for all problem instances. |
| Candidate validation outcome | Is the artifact correct and eligible for acceptance? | Not evidence that its design is generally superior. |
| Experiment lineage | Which recorded experiments preceded a candidate? | Does not by itself establish causality. |
| Compute observations | How were computational resources used? | Availability, dispatched time and hardware utilization are not interchangeable. |
| Accepted result history | What has actually passed the acceptance path? | Separate from unverified or missing observations. |

Negative results, rejected candidates and incomplete evaluations matter because they constrain later hypotheses. Repeatedly measuring a different candidate under different conditions without tracking those differences can create misleading comparisons.

## What is reproducible here?

Only the public demo and its synthetic artifacts are reproducible from this repository. The demo uses a fixed invented workload and fixed proposal order. Its independent verification rejects an injected inconsistent claim. The figure is generated from exactly that output.

No private benchmark measurements are included, so this repository does not establish competitive performance, rank, speedup, AI-model superiority, or the effectiveness of an individual algorithmic mechanism. Production results require their own evidence and disclosure review.
