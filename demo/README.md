# A tiny, verifiable research loop

[Home](../README.md) · [Architecture](../docs/architecture.md)

This example illustrates the *acceptance boundary*, not the competition's arithmetic problem or private solver.

## Invented problem

Four batches of work have sizes 7, 14, 23 and 38. Choose a fixed batch capacity b from 1 to 16. Each launched batch incurs 4 units of overhead and b units for its reserved capacity, even if partly empty. The total synthetic cost is:

```text
cost(b) = sum over workloads n of ceil(n / b) * (b + 4)
```

The primary evaluator uses this closed form. The independent replay uses a separate simulation of launching batches and consuming capacity. They must agree. The initial capacity is 1.

Two named proposal lanes alternate according to a fixed script. There is **no LLM call, parallel worker, production search policy, real competition input or network operation**.

## Run

Node.js 20+; no dependencies.

```bash
node demo/run.mjs
node --test demo/demo.test.mjs
```

The JSON is printed to standard output. To regenerate the checked-in synthetic artifacts from the repository root:

```bash
node demo/run.mjs > demo/expected.json
node demo/run.mjs --svg > assets/demo-trajectory.svg
```

![Synthetic cost trajectory](../assets/demo-trajectory.svg)

## Expected trace

| Trial | Source | Capacity | Claimed | Replayed | Decision | Incumbent |
| ---: | --- | ---: | ---: | ---: | --- | ---: |
| 1 | design | 2 | 252 | 252 | accepted | 252 |
| 2 | search | 4 | 176 | 176 | accepted | 176 |
| 3 | design | 3 | 203 | 203 | not-better | 176 |
| 4 | search | 8 | 132 | 132 | accepted | 132 |
| 5 | design | 8 | 132 | 132 | not-better | 132 |
| 6 | search | 0 | — | — | invalid | 132 |
| 7 | design | 10 | 1 | 140 | mismatch | 132 |
| 8 | search | 6 | 160 | 160 | not-better | 132 |

The invalid candidate (capacity 0) is rejected before evaluation. The inconsistent claim is injected deliberately. Repeated or worse results leave the incumbent unchanged.

The tests cover the fixed trace, invalid inputs, evaluator/replay agreement across the complete allowed capacity range, monotonic acceptance, inconsistent claims and byte-for-byte regeneration of the committed artifacts.

## Limits

This intentionally small example demonstrates control flow and verification, not a sophisticated optimizer. Its final synthetic cost is not a competition score, actual speedup, or evidence of AI performance. The implementation does not have production process isolation, crash recovery or distributed execution.
