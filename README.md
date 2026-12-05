<p align="center"><img src="assets/hero.svg" alt="Santa 2026 — Autonomous Algorithm Research" width="100%"></p>

<p align="center"><strong>Building a research loop, not just a solver.</strong></p>
<p align="center">AI-assisted algorithm design · heterogeneous compute · verified experimentation</p>
<p align="center">
  <a href="README.ja.md">日本語</a> · <a href="docs/architecture.md">Architecture</a> · <a href="docs/methodology.md">Research methodology</a> · <a href="demo/README.md">Runnable demo</a> · <a href="DISCLOSURE.md">Disclosure policy</a>
</p>

---

## Overview

This is the public research companion to my ongoing work on [Kaggle Santa 2026 — The Elf Calculator](https://www.kaggle.com/competitions/santa-2026), an arithmetic-program optimization challenge. The task is to construct target integers from given starting values with as few arithmetic instructions as possible under a finite-register constraint.

Rather than treating the challenge as a one-off search problem, I built an experimental system in which AI-assisted algorithm design, CPU/GPU computation, independent result checking and research observability form a feedback loop.

**The central question:** can a software system turn experimental evidence into the next useful algorithmic hypothesis, while preserving a reliable boundary between proposed and verified improvements?

> **Scope.** This repository is a curated public showcase, not the competition solver. The actual search algorithms, competition inputs and solutions, live scores, private evaluation sets and operational configuration are deliberately excluded. The runnable example below is a separate, invented workload.

## At a glance

| Research challenge | Engineering response |
| :--- | :--- |
| AI proposals can be plausible but wrong | Isolate trials, evaluate candidates and record outcomes. |
| Different computations need different resources | Separate design/evaluation from parallel CPU/GPU exploration. |
| A promising intermediate artifact is not a valid solution | Independently verify complete candidates and require strict improvement. |
| Uncontrolled comparisons can mislead | Compare under matched evaluation conditions and retain provenance. |
| A long-running research system is hard to inspect | Use read-only dashboards to track experiments, failures and resource observations. |

## System architecture

![Conceptual architecture: design and search lanes feed an independent verification gate](assets/architecture.svg)

The private system has two complementary experimental roles and an independent acceptance path.

| Layer | Responsibility |
| :--- | :--- |
| **Design & evaluation** | AI-assisted hypothesis generation, isolated implementation and comparable evaluation. |
| **Compute search** | Continued exploration using available CPU/GPU capacity, with candidate artifacts collected for evaluation. |
| **Verification** | Replay candidates, reject invalid or non-improving results, and preserve the accepted incumbent. |
| **Observability** | Read-only experiment summaries, lineage, comparison metrics and failure diagnostics; feed findings into the next research cycle. |

The diagram is intentionally conceptual: it communicates the actual separation of responsibilities without exposing the private solver, worker configuration, prompts or optimization heuristics.

Read more: [architecture and interfaces](docs/architecture.md) · [evaluation and evidence](docs/methodology.md).

## Try the workflow locally

The public demo models a tiny **synthetic batching problem**, not the Santa 2026 problem. It uses two scripted proposal lanes, a deterministic evaluator, an independently implemented replay check, and a strict-improvement gate. One invalid proposal and one deliberately inconsistent score demonstrate why verification matters.

It runs locally with **Node.js 20+**, without installation, model accounts, network access, or competition data.

```bash
git clone https://github.com/Kaito-Rowing/santa2026-open.git
cd santa2026-open
node demo/run.mjs
node --test demo/demo.test.mjs
```

![Synthetic demo: verified best cost over eight scripted trials, not competition results](assets/demo-trajectory.svg)

<p align="center"><sub>Illustration generated directly from the runnable demo. These numbers are synthetic costs, not Kaggle scores, production metrics or evidence of LLM performance.</sub></p>

| Baseline cost | Final accepted cost | Accepted proposals | Rejected proposals |
| :---: | :---: | :---: | :---: |
| 410 | 132 | 3 | 5 |

The improvement is intentionally easy to demonstrate; it is not a claim about optimization performance. The important behavior is that invalid, inconsistent and non-improving proposals leave the incumbent unchanged.

[Demo walkthrough](demo/README.md) · [Raw synthetic output](demo/expected.json) · [Source](demo/run.mjs) · [Tests](demo/demo.test.mjs).

## What this project explores

- **AI as an algorithm-design collaborator:** use experiment outcomes to guide the next hypothesis instead of accepting generated code on plausibility.
- **Resource-aware experimentation:** combine heterogeneous compute with separation between experimental roles.
- **Trustworthy promotion:** separate intermediate candidate generation from the final correctness and improvement check.
- **Research observability:** retain negative outcomes, provenance and comparable measurements rather than presenting only successful trials.

This is an ongoing independent project. It is not affiliated with Kaggle or any model provider. No leaderboard rank, production benchmark or speedup is asserted here.

## Repository map

| Path | Contents |
| :--- | :--- |
| [`docs/architecture.md`](docs/architecture.md) | Conceptual design and boundaries |
| [`docs/methodology.md`](docs/methodology.md) | Evaluation, evidence and failure analysis |
| [`demo/`](demo/) | Standalone synthetic demonstration and regression tests |
| [`assets/`](assets/) | Original SVG diagrams and synthetic result figure |
| [`DISCLOSURE.md`](DISCLOSURE.md) | Publication scope and competition-data policy |
| [`README.ja.md`](README.ja.md) | 日本語の概要 |

---

**Maintainer:** [Kaito-Rowing](https://github.com/Kaito-Rowing)  
**Project status:** ongoing research · public companion snapshot

The public materials are separate from the private competition implementation. See the [disclosure policy](DISCLOSURE.md) for what is intentionally not included.
