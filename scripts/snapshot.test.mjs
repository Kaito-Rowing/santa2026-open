import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderSnapshot, validateSnapshot } from "./render-snapshot.mjs";

const source = JSON.parse(readFileSync(new URL("../data/research-snapshot.json", import.meta.url), "utf8"));
const figure = readFileSync(new URL("../assets/research-snapshot.svg", import.meta.url), "utf8");

test("reviewed snapshot validates and reproduces the committed SVG", () => {
  assert.equal(validateSnapshot(source), source);
  assert.equal(renderSnapshot(source), figure);
});

test("changed reviewed data is reflected in captions, accessible description and date", () => {
  const changed = structuredClone(source);
  changed.as_of_jst = "2027-01-01 00:00";
  changed.investigations.proof_of_concept = 46;
  changed.measurement_records.whole_construction = 111;
  changed.reported_design_routes.routes = 3;
  const result = renderSnapshot(changed);
  assert.match(result, /2027-01-01 JST/);
  assert.match(result, /47 research records/);
  assert.match(result, /46 PoCs/);
  assert.match(result, /111 whole/);
  assert.match(result, /3 reported routes combined/);
});

test("inconsistent or invalid counts are rejected", () => {
  const bad = structuredClone(source);
  bad.generations.registered += 1;
  assert.throws(() => renderSnapshot(bad), /Inconsistent generation totals/);
  bad.generations.registered -= 1;
  bad.reported_design_routes.calls = -1;
  assert.throws(() => renderSnapshot(bad), /Invalid count/);
});

test("zero-count snapshots produce finite geometry", () => {
  const empty = structuredClone(source);
  for (const k of Object.keys(empty.generations)) empty.generations[k] = 0;
  for (const k of Object.keys(empty.reported_design_routes)) empty.reported_design_routes[k] = 0;
  assert.doesNotMatch(renderSnapshot(empty), /NaN|Infinity/);
});
