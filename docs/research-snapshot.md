# Public research activity snapshot

[Home](../README.md) · [Methodology](methodology.md) · [Disclosure](../DISCLOSURE.md)

![Research activity snapshot](../assets/research-snapshot.svg)

**As of:** 2026-12-06 00:01 JST (private research dashboard timestamp). This is a manually curated disclosure of aggregate research activity, not an automated live feed. The underlying private records were consulted when preparing this public snapshot.

## Research archive

| Metric | Count | Definition / source |
| --- | ---: | --- |
| Proof-of-concept investigation records | 45 | PoC report index in the research archive |
| External-method review records | 1 | Separate research-index entry, not a PoC |
| Total archived investigation records | 46 | Sum of the two categories above |

An investigation record is a documented inquiry, not an accepted optimization or necessarily a successful experiment.

## Generation and measurement ledger

| Metric | Count | Definition / source |
| --- | ---: | --- |
| Registered generations | 57 | Count of generation rows in the dashboard's full lineage ledger |
| Complete | 55 | Rows with the recorded complete status |
| Failed | 2 | Rows with the recorded failed status |
| Marked promoted | 39 | Rows with a promotion mark; includes seed promotions |
| Whole-construction measurement records | 110 | Total reported by the corresponding generation-measurement section |
| Partial-graph measurement records | 7 | Total reported by the corresponding generation-measurement section |
| Total measurement records | 117 | Sum of the two reported measurement record counts |

A measurement record represents a reported evaluation batch, potentially including multiple problem evaluations. A generation may have multiple measurements. These counts must not be added as if they were independent experiments. Generation completion or promotion does not imply competitive improvement.

## AI design-route activity

Only the **two model routes listed in the dated dashboard** are included. Their individual identities and outcomes are not reported here.

| Metric | Aggregate count |
| --- | ---: |
| Design calls (including retries) | 53 |
| Saved proposals | 44 |
| Qualified builds | 34 |
| Completed generations attributed to these routes | 34 |
| Promoted generations attributed to these routes | 22 |

These are summed columns from the two dashboard route summaries, with their original definitions. Initial seeds and reservations lacking model attribution are excluded by that summary. The denominators and units differ: calls can include retries, and generation outcomes need not be a one-to-one conversion of calls. The 22 attributed promotions therefore should not be directly compared to 39 as a model success rate. Other routes are not represented by zero.

## Dashboard implementation observation

An internal engineering note dated 2026-12-05 recorded rendering the integrated dashboard in **1.47 s cold** and **0.28 s cached** wall time. These are two documented observations for one version of the observation pipeline, not a benchmark of the search system, not a distribution of runtimes and not a guaranteed latency. No host identity, capacity, live load or competitive measurements are included.

## Auditability and limitations

The source classes are the internal research report index, the timestamped dashboard's generation/measurement and model-route sections, and the dashboard engineering notes. The public numbers are transcribed from those records with simple counts or sums; raw private data, commit identifiers, and links are intentionally omitted. The figures have not been independently audited or remeasured for this publication.

The [machine-readable snapshot](../data/research-snapshot.json) contains the same figures. The SVG is derived from these values, not a screenshot of the private dashboard.

To reproduce the public SVG from the curated JSON (Node.js 20+):

```bash
node scripts/render-snapshot.mjs > assets/research-snapshot.svg
node --test scripts/snapshot.test.mjs
```

For future updates, preserve the snapshot timestamp, verify the definitions, and publish only reviewed aggregate fields. Do not connect the public repository to the private dashboard automatically.
