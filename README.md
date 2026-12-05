<p align="center"><img src="assets/hero.svg" alt="Santa 2026 — Autonomous Algorithm Research" width="100%"></p>

<p align="center"><strong>Building a research loop, not just a solver.</strong></p>
<p align="center">AI-assisted algorithm evolution · distributed CPU/GPU experimentation · independent verification</p>
<p align="center">
  <a href="README.ja.md">日本語</a> · <a href="docs/architecture.md">Architecture</a> · <a href="docs/research-snapshot.md">Research evidence</a> · <a href="docs/reliability.md">Reliability</a> · <a href="demo/README.md">Demo</a>
</p>

---

## The project

This repository presents an ongoing independent research system developed for [Kaggle Santa 2026 — The Elf Calculator](https://www.kaggle.com/competitions/santa-2026), an arithmetic-program optimization challenge. The system combines AI-assisted design of algorithms, heterogeneous computing, controlled experiments, and independent result verification. Rather than asking an AI to solve the competition directly, the project explores how AI can participate in the **scientific process of improving an optimizer**: propose a change, implement it, measure it, record what happened, and use that evidence to guide another experiment.

The underlying mathematical challenge is to generate target integers with as few arithmetic instructions as possible while respecting a finite-register constraint. An efficient abstract computation graph is not necessarily an efficient executable program: intermediate values occupy registers, and recomputation may increase the final instruction count. That distinction motivates evaluating complete artifacts rather than optimizing a convenient proxy in isolation.

> **Public research portfolio, not a solver release.** This repository contains an independently written account of the system and selected noncompetitive aggregates from documented research records. It does not contain the actual competition solver, prompts, problems, solutions, leaderboard scores, private infrastructure configuration, or live dashboards.

## Real research activity

![Documented research activity: 46 research records, 57 registered generations, 117 measurement records, 39 marked promoted; aggregate model design activity](assets/research-snapshot.svg)

**Snapshot: 6 December 2026, 00:01 JST.** These are aggregate counts from the private research ledger and archived investigation index, not simulated statistics. The generation ledger contains 55 completed and 2 failed records. The 39 promotion marks include seed promotions; a promotion is an internal research decision, not necessarily an improvement to the competition submission.

The measurement totals count evaluation records, not individual problem executions. The design-route summary covers the two model routes reported in this snapshot; calls include retries, and the columns are different units. No model-specific win rates or competition performance is disclosed.

[Read the definitions, provenance and limits →](docs/research-snapshot.md) · [Machine-readable snapshot](data/research-snapshot.json).

## 1 · System architecture

![Two experimental lanes and one independent verification gate](assets/architecture.svg)

The original architecture separates AI-paced research from compute-paced exploration. This allows experimentation to continue during gaps in model availability and prevents every use of compute from requiring another language-model request.

| Layer | Implemented responsibility | Design rationale |
| --- | --- | --- |
| **Design & evaluation (MetaEvolve)** | Model-assisted hypotheses and candidate implementations; staged, comparable evaluation; generation and lineage records | Separate an interesting proposal from measured evidence |
| **Opportunistic compute** | Reuse evaluated artifacts for further CPU/GPU exploration, with resource arbitration and persistent candidate handoff | Decouple compute throughput from the rate of AI calls |
| **Independent verification** | Recheck eligible complete candidate programs and accept strictly better valid artifacts | Do not trust a generated implementation or intermediate metric as its own verifier |
| **Observability** | Read-only dashboards of experiments, lineage, failures, resource observations and accepted-result history | Make long-running research inspectable without controlling the search |

The system uses Python orchestration, C++ candidate implementations, restricted compiled WebAssembly execution, CPU/GPU worker processes, SQLite research records, and Git-based artifact provenance. This list describes technologies and roles, not deployment instructions or a security certification.

[Detailed architecture →](docs/architecture.md)

## 2 · Autonomous algorithm evolution

![Conceptual workflow for evidence, hypothesis, isolation, staged evaluation, matched comparison and archival](assets/evolution-cycle.svg)

A generation is a recorded research attempt, not a guaranteed improvement. A model may be asked to refine an existing idea, propose a new construction, or investigate an observed failure. Candidate code is compiled and checked in an isolated execution path; invalid or inconclusive attempts are recorded instead of being silently treated as results.

The evaluation process distinguishes quick screening, development-set comparisons, and held-out measurements. A useful comparison requires compatible problem sets, compute conditions and budgets; if relevant conditions change, a parent may need to be measured again. Failed or incomplete evaluations are not represented as comparable successes.

Several design routes can be used, with provider failure and availability recorded separately from mathematical merit. Deterministic repair handles some known build errors before requesting further model assistance. Expensive design work and the deterministic evaluation path have separate responsibilities.

A promising generation may enter a research lineage, but this **does not grant it the right to replace a competition solution**. The independent acceptance path remains separate.

[Evaluation protocol and research evidence →](docs/methodology.md)

## 3 · Engineering for long-running experiments

The private implementation is designed for extended operation across multiple computing resources. Resource allocation, execution, candidate verification, and reporting can fail independently; therefore the research system needs durable state and explicit boundaries rather than a single fragile autonomous script.

| Engineering concern | Approach used in the private system |
| --- | --- |
| Interrupted execution | Saved proposal and evaluation checkpoints, resumable generation records |
| CPU/GPU contention | Resource guards, reservation awareness, bounded jobs, deferred work |
| Candidate loss or duplication | Persistent candidate handoff, independent replay, duplicate-aware acceptance |
| Model or build failure | Provider-health tracking, timeouts, bounded repair and retry paths |
| Evaluation leakage | Held-out results kept out of design feedback and competition candidate flow |
| Observability overhead | Read-only snapshots, bounded reads, rendering outside database transactions |

Documented qualification tests include preserving an eligible result after interruption and checking that replaying an already accepted trial does not create a second acceptance event. These tests are evidence of specific recovery paths, not a claim that all possible operational failures are solved.

[Recovery, failure semantics and guardrails →](docs/reliability.md)

## 4 · Research as a feedback loop

The internal archive contains 45 proof-of-concept investigations and one external-method review. Its purpose is to retain both Go and No-Go decisions, the limits of experiments, and reusable evidence so that later design work does not repeat already rejected ideas without a new reason.

The research dashboard distinguishes:

- generation and lineage history;
- matched parent/child comparisons;
- model request, build and evaluation outcomes;
- candidate validation and accepted-result history;
- compute observations, including the distinction between dispatch time and measured hardware utilization;
- negative results, incomplete evaluations and operational failures.

The public snapshot above intentionally reports only noncompetitive activity counts. One documented dashboard rendering observation was 1.47 s without cache and 0.28 s with cache. This describes the observer, not the optimizer or cluster performance.

[Research methodology →](docs/methodology.md) · [Snapshot provenance →](docs/research-snapshot.md)

## 5 · Next research directions

The central direction is to improve the quality of autonomous experimentation, not just increase the number of model calls.

- Better evidence selection: feed useful negative results and comparable observations into new design tasks.
- Better resource economics: measure the marginal value of additional experiments before allocating more compute.
- More reliable recovery: test interruption, partial completion and duplicate delivery at system boundaries.
- Provider-neutral evaluation: integrate additional AI design routes, including a possible Grok route, under comparable evaluation conditions.

Grok integration is a prospective research direction, not a claim that Grok currently runs the private system. Comparing model routes fairly would require controlled task selection, cost and time accounting, and independent artifact validation.

## 6 · Small reproducible demonstration

A standalone teaching example demonstrates the acceptance boundary on an invented batching problem. It is deliberately **not** a scaled-down competition solver, live AI experiment, or representation of the production research system's performance.

<details><summary>Run the synthetic example (Node.js 20+, no dependencies)</summary>

```bash
git clone https://github.com/Kaito-Rowing/santa2026-open.git
cd santa2026-open
node demo/run.mjs
node --test demo/demo.test.mjs
```

![Synthetic example: accepted cost, not competition performance](assets/demo-trajectory.svg)

The demonstration uses scripted proposals, two implementations of the cost computation, and a strict acceptance gate. Invalid proposals and deliberately inconsistent claims do not alter the incumbent.

[Demo walkthrough](demo/README.md) · [Source](demo/run.mjs) · [Expected JSON](demo/expected.json).

</details>

## Repository map

| File | Purpose |
| --- | --- |
| [Architecture](docs/architecture.md) | System boundaries, roles, and conceptual interfaces |
| [Research methodology](docs/methodology.md) | Evaluation, lineage, evidence, and interpretation |
| [Research snapshot](docs/research-snapshot.md) | Actual public aggregates, definitions, and limitations |
| [Reliability](docs/reliability.md) | Failure handling and long-running operation |
| [Disclosure policy](DISCLOSURE.md) | What is intentionally withheld |
| [Snapshot JSON](data/research-snapshot.json) | Curated machine-readable research counts |
| [Demo](demo/README.md) | Independent reproducible teaching example |

---

**Maintainer:** [Kaito-Rowing](https://github.com/Kaito-Rowing) · Independent research and personal software-development project

**Status:** ongoing research · curated public snapshot. Not affiliated with Kaggle or any model provider. No leaderboard rank, optimizer speedup or claim of competitive superiority is made here.
