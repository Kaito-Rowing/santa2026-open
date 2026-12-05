# Reliability and long-running operation

[Home](../README.md) · [Architecture](architecture.md) · [Methodology](methodology.md)

A continuously running experiment can lose useful evidence even if its optimizer is correct: a worker may exit, a provider may be unavailable, a result may arrive twice, or a dashboard may interfere with the process it observes. The system separates these failure domains.

## Failure handling and state

| Failure or ambiguity | Implemented approach described in the internal design records | Remaining limitation |
| --- | --- | --- |
| Model timeout or provider error | Persist request and provider-health state; use eligible alternative routes or defer work | Availability is not guaranteed |
| Invalid candidate or build failure | Constrained build/execution, initial checks, bounded repair paths and explicit failure records | Correctness checks do not prove all security properties |
| Interrupted generation | Reuse saved proposals and completed evaluation checkpoints; recheck recovered executable candidates | A failed or unrecoverable attempt may remain incomplete |
| Resource contention | Resource guards, bounded jobs, defer or retry rather than treating contention as a mathematical failure | Coordination is not a proof of zero interference |
| Deferred candidate processing | Persistent handoff between candidate production and validation | Durable state alone does not guarantee eventual success |
| Duplicate delivery or replay | Independently check the current incumbent, keep acceptance history, reject non-improvements | Other integration failures still require investigation |
| Incompatible comparison | Record environment and protocol; remeasure comparable parent data when needed | Stochastic variance remains |
| Dashboard update failure | Read-only bounded database access; keep previous rendered output on failure | A stale output must be recognized as stale |

## Documented recovery qualifications

Internal implementation notes describe controlled tests in which a candidate available before interruption was recovered, independently verified, and accepted in an isolated artifact store. Replaying the same trial did not create another acceptance event. Other qualification records cover worker interruption, partial measurement recovery, and resuming from evaluation checkpoints.

These are documented, scenario-specific qualification results. They were not rerun for the public showcase, and the fixtures, numerical results, infrastructure and raw logs are not distributed. They are not evidence that all crash windows or distributed failure modes have been eliminated.

## Operational principles

The system separates resource-intensive search from model-request pacing and maintains durable experiment state. Candidate work is bounded and may be deferred if resources are unavailable. Observers read data without acquiring the search's acceptance authority. When an experiment cannot be completed or a comparison is not valid, the record should retain that distinction.

The project aims to improve recovery tests and evidence accounting over time, including interruption at different boundaries, partial completion and repeated delivery. No deployment instructions, exact scheduler policy, credential details, host configuration or security-sensitive sandbox configuration are provided here.
