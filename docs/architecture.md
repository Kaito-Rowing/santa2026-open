# Architecture

[Home](../README.md) · [Methodology](methodology.md) · [Reliability](reliability.md) · [Research snapshot](research-snapshot.md)

![Conceptual architecture](../assets/architecture.svg)

## Why build a research system?

A language-model response, a search result and a verified executable artifact are different kinds of evidence. A finite-register optimization problem makes this distinction especially important: a short abstract graph may require extra instructions when converted into a legal register program. Accordingly, the system separates research decisions from competition acceptance, and model-assisted design from the consumption of compute.

## Two experimental planes

| Plane | Inputs (conceptual) | Outputs | Boundary |
| --- | --- | --- | --- |
| Design and evaluation | Research questions, archived evidence, eligible parent artifacts | Candidate implementations, generation records and comparable measurements | No direct authority to replace competition artifacts |
| Opportunistic search | Evaluated artifacts, permitted work and available resources | Candidate artifacts and aggregate search observations | No direct authority to replace competition artifacts |

The second plane can work without initiating another AI design call. Resource coordination aims to make use of available capacity while yielding to prioritized work. Exact reservation rules, hardware identity, queue schema and scheduling heuristics are intentionally withheld.

## Technology and execution boundaries

The private system uses Python for coordination, C++ for candidate implementations, a restricted WebAssembly-based execution path, CPU/GPU worker processes, SQLite for research state, and Git for artifact provenance. Candidate builds use an isolated build environment. Compiled modules are evaluated through a fixed host interface with restricted imports and execution bounds.

This is a defense-in-depth design, not a claim that generated code is inherently safe. Public material does not document the sandbox profile, allowed imports, resource limits, deployment or bypass-relevant details.

## Generation lifecycle

![Generation cycle](../assets/evolution-cycle.svg)

The generation archive distinguishes candidates, evaluations, and promotions. Conceptually, a generation passes through these stages:

1. **Evidence selection:** choose an experiment based on prior research records and eligible lineage information.
2. **Design:** an available AI route proposes a hypothesis and implementation. Provider failures are recorded.
3. **Build:** compile and run initial correctness checks under constrained conditions. Known build errors may receive bounded deterministic repair; harder errors can be returned for model-assisted repair.
4. **Evaluate:** staged measurements screen weak or broken proposals before more expensive comparisons; held-out measurements are separated from design feedback.
5. **Compare:** consider matching measurement conditions, parent measurements, and the difference between incomplete and valid complete observations.
6. **Archive:** retain decisions, lineage and negative results. A generation marked promoted is a research state, not a competition-score claim.

## Independent acceptance path

The verification path checks an eligible candidate against the applicable arithmetic and register constraints and compares its result with the current accepted artifact. A strict improvement must be independently established. Candidate production, generation promotion, and competition-artifact acceptance are separate events.

This separation also creates a clear provenance boundary: proposals and intermediate results can remain useful experimental evidence even when no valid improvement is accepted.

## Observation plane

The dashboard reads experiment records and accepted-artifact history, distinguishes the scopes of observations and renders summaries. Reads are bounded and rendering occurs outside the database transaction. The observer does not initiate computation, reserve workers or submit solutions.

The architecture described here is a curated account of an evolving implementation. It omits specific algorithms, operational parameters, credentials, host details and competitive results.
