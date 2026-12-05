# Architecture

[Home](../README.md) · [Methodology](methodology.md) · [Demo](../demo/README.md)

![Conceptual architecture](../assets/architecture.svg)

## Design objective

The system is an experimental loop for an ongoing combinatorial optimization challenge. Its purpose is to explore algorithmic changes under measurable conditions while avoiding a direct path from an AI suggestion or intermediate search result to the accepted competition artifact.

This document describes responsibilities, not the implementation, scheduling policy or solver strategy. The public demo is an educational analogue, not a copy of any production component.

## Components and boundaries

| Component | Input (conceptual) | Output (conceptual) | Boundary |
| --- | --- | --- | --- |
| Design lane | Previous evidence and research question | Candidate implementation and experiment record | No direct acceptance authority |
| Search lane | Work description and available compute | Candidate artifact | No direct acceptance authority |
| Independent verification | Candidate plus applicable constraints | Validity, comparable cost and acceptance decision | Recompute rather than trust the claimed result |
| Accepted archive | Verified improvement | Accepted artifact and provenance | Distinguish accepted from proposed |
| Observation layer | Recorded measurements and outcomes | Research summaries | Read-only with respect to the experiment state |

## Lifecycle

1. Formulate a hypothesis or allocate an exploration task.
2. Evaluate the candidate within the relevant experimental boundary.
3. Record its result, including failures or missing observations.
4. Pass a candidate for independent validation if it is eligible for consideration.
5. Accept only when validity and strict improvement are established.
6. Use the accumulated evidence to inform subsequent experiments.

This is a conceptual lifecycle. It does not expose the actual order, timing, thresholds, resource reservation protocol or implementation details of the private system.

## Why separate the roles?

Algorithm design and search are not identical workloads. Separating their responsibilities makes it easier to reason about experimental comparisons, compute utilization and failures. Independent checking then provides a distinct correctness boundary even if a candidate's own evaluator is mistaken.

An observation pipeline is deliberately not the mechanism that accepts candidates. It should present evidence from recorded experiments, distinguish completed from incomplete measurements, and avoid changing the state it observes.

## Public demonstration

The [synthetic demo](../demo/README.md) implements a very small single-process version of the acceptance contract: two scripted sources, two independent cost calculations, an incumbent and a decision record. It does not implement actual LLM inference, process isolation, scheduling, parallel computation or production persistence.
