import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluate, replay, runDemo, renderSvg } from "./run.mjs";

test("independent calculations agree across the entire allowed domain", () => {
  for (let b=1; b<=16; b++) assert.equal(evaluate(b), replay(b), `capacity ${b}`);
});

test("invalid capacities are rejected by both implementations", () => {
  for (const b of [0,-1,17,2.5,NaN,Infinity,"4",null]) {
    assert.throws(() => evaluate(b), RangeError);
    assert.throws(() => replay(b), RangeError);
  }
});

test("fixed scripted experiment produces the documented decisions", () => {
  const r=runDemo();
  assert.equal(r.baseline,410);
  assert.equal(r.finalBest,132);
  assert.deepEqual(r.trials.map(t=>t.decision),[
    "accepted","accepted","not-better","accepted","not-better","invalid","mismatch","not-better"
  ]);
  assert.deepEqual(r.trials.map(t=>t.best),[252,176,176,132,132,132,132,132]);
});

test("only strict, verified improvements change the incumbent", () => {
  const r=runDemo();
  let best=r.baseline;
  for (const t of r.trials) {
    if (t.decision==="accepted") {
      assert.equal(t.claimed,t.verified);
      assert.ok(t.verified<best);
      best=t.verified;
    }
    assert.equal(t.best,best);
  }
  const falseClaim=r.trials.find(t=>t.decision==="mismatch");
  assert.equal(falseClaim.claimed,1);
  assert.equal(falseClaim.verified,140);
});

test("committed JSON and SVG are reproducible", () => {
  const r=runDemo();
  assert.equal(readFileSync(new URL("./expected.json",import.meta.url),"utf8"),JSON.stringify(r,null,2)+"\n");
  assert.equal(readFileSync(new URL("../assets/demo-trajectory.svg",import.meta.url),"utf8"),renderSvg(r));
});
