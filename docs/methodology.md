# Research methodology

[Home](../README.md) · [Architecture](architecture.md) · [Research snapshot](research-snapshot.md) · [Reliability](reliability.md)

## Research question

Can AI-guided algorithm design become a useful experimental loop without confusing generated code with scientific evidence? The project treats an AI proposal as a hypothesis. An experiment needs correctness checks, objective measurements and a recorded decision before that hypothesis can influence later work.

## Staged evaluation and comparability

| Stage | Purpose |
| --- | --- |
| Initial screening | Detect invalid outputs, broken implementations and uninformative candidates before expensive runs |
| Development comparison | Evaluate eligible changes under recorded, comparable conditions |
| Further investigation | Examine promising or ambiguous observations with additional measurements |
| Holdout | Obtain evidence separated from the design feedback and competition-candidate path |

A parent/child difference is interpretable only in the context of its evaluation protocol, problem set, budget, execution environment and randomization. A change in protocol or machine can require a new parent measurement. Missing or incomplete observations must remain visible rather than being silently converted into successes or zero improvements.

The public documents intentionally omit the actual evaluation sets, allocations, thresholds and competitive measurement values.

## Provenance and negative results

The investigation archive records proof-of-concept reports and decisions, including experiments that were not adopted. The generation archive records the lineage and outcome of each research attempt.

The dated [public snapshot](research-snapshot.md) reports 45 PoC records, one external-method review, and the aggregate generation and measurement counts. These are evidence of research activity, not of general superiority or leaderboard progress.

## Distinct measures

| Observation | Answers | Does not establish |
| --- | --- | --- |
| Validity | Can a complete artifact satisfy constraints? | That it is better |
| Objective value | How good is the artifact on this measured instance? | Generalization to unseen problems |
| Matched parent/child comparison | Did the design improve under comparable conditions? | The causal contribution of each code change |
| Generation promotion | Was a research candidate marked for further use? | A competition-score improvement |
| Model-route records | What happened to requests, proposals, builds and evaluations? | A causal ranking of model quality |
| Resource observations | How were jobs dispatched and measured? | Energy usage or GPU hardware utilization unless measured |
| Accepted artifact history | What passed independent checking and acceptance? | Performance outside the evaluated scope |

## Comparing AI design routes

The system records provider failures, generated proposals, qualified builds, completed generations and promotions. Different routes may receive different tasks and retries, so raw counts or percentages cannot be interpreted as a fair head-to-head model benchmark. A future provider comparison would require matched tasks, reproducible inputs, consistent budgets, and the same independent evaluation path.

## Reproducibility boundary

The public [demo](../demo/README.md) and its synthetic artifacts are reproducible without private data. The public research snapshot is a fixed disclosure of internally documented aggregates; the private ledgers cannot be independently reproduced from this repository. No competition scores or rank, optimizer speedup, AI-model superiority or algorithm-specific effectiveness is asserted.
