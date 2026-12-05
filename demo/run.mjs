import { pathToFileURL } from "node:url";

// Invented workload; unrelated to Kaggle inputs or instruction generation.
export const WORKLOAD = Object.freeze([7,14,23,38]);

function validateBatch(batch) {
  return Number.isSafeInteger(batch) && batch >= 1 && batch <= 16;
}

export function evaluate(batch) {
  if (!validateBatch(batch)) throw new RangeError("batch size must be an integer from 1 to 16");
  return WORKLOAD.reduce((sum,n)=>sum+Math.ceil(n/batch)*(batch+4),0);
}

export function replay(batch) {
  if (!validateBatch(batch)) throw new RangeError("invalid batch size");
  let cost=0;
  for (const n of WORKLOAD) {
    let remaining=n;
    while(remaining>0) {
      remaining-=Math.min(remaining,batch);
      cost+=4;
      for(let slot=0;slot<batch;slot++) cost++;
    }
  }
  return cost;
}

export function runDemo() {
  const schedule=[
    {lane:"design",batch:2},
    {lane:"search",batch:4},
    {lane:"design",batch:3},
    {lane:"search",batch:8},
    {lane:"design",batch:8},
    {lane:"search",batch:0},
    {lane:"design",batch:10,claimOverride:1},
    {lane:"search",batch:6}
  ];
  let best=replay(1);
  const baseline=best;
  const trials=schedule.map((proposal,i)=>{
    let claimed=null,verified=null,decision;
    if(!validateBatch(proposal.batch)) {
      decision="invalid";
    } else {
      claimed=proposal.claimOverride ?? evaluate(proposal.batch);
      verified=replay(proposal.batch);
      if(claimed!==verified) decision="mismatch";
      else if(verified<best) {decision="accepted";best=verified;}
      else decision="not-better";
    }
    return {trial:i+1,lane:proposal.lane,batch:proposal.batch,claimed,verified,decision,best};
  });
  return {kind:"synthetic-demo",workload:[...WORKLOAD],baseline,trials,finalBest:best};
}

export function renderSvg(report) {
  const xs=i=>108+i*113;
  const ys=v=>318-(v-100)*0.62;
  const points=[report.baseline,...report.trials.map(t=>t.best)];
  let steps=`M ${xs(0)} ${ys(points[0])}`;
  for(let i=1;i<points.length;i++) steps+=` H ${xs(i)} V ${ys(points[i])}`;
  const grid=[100,200,300,400].map(v=>`<path d="M 108 ${ys(v)} H 1012" stroke="#26384d" stroke-dasharray="4 6"/><text x="90" y="${ys(v)+4}" text-anchor="end" fill="#9fb4c9" font-size="13">${v}</text>`).join("");
  const labels=points.map((v,i)=>`<text x="${xs(i)}" y="348" fill="#9fb4c9" text-anchor="middle" font-size="13">${i}</text>`).join("");
  const marks=report.trials.map((t,i)=>{
    const x=xs(i+1);
    if(t.decision==="accepted") return `<circle cx="${x}" cy="${ys(t.best)}" r="6" fill="#5eead4" stroke="#101e30" stroke-width="2"/><text x="${x}" y="${ys(t.best)-12}" text-anchor="middle" fill="#d8fff7" font-size="14">${t.best}</text>`;
    const c=t.decision==="not-better"?"#a4b6ca":"#ffb86b";
    return `<path d="M ${x-5} ${ys(t.best)-5} l 10 10 m -10 0 l 10 -10" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="420" viewBox="0 0 1120 420" role="img" aria-labelledby="title desc"><title id="title">Synthetic demonstration: verified best cost across eight scripted trials</title><desc id="desc">Cost falls from ${report.baseline} to ${report.finalBest}; non-improving, invalid and mismatched candidates do not change the incumbent. Not Kaggle results.</desc><rect width="1120" height="420" rx="20" fill="#101e30"/><g font-family="Arial, Helvetica, sans-serif"><text x="48" y="47" fill="#f1f7fc" font-size="26" font-weight="bold">Evidence before acceptance</text><text x="48" y="73" fill="#9fb4c9" font-size="15">Synthetic batching cost · lower is better · no competition data</text><text x="1070" y="45" text-anchor="end" fill="#5eead4" font-size="14" font-weight="bold">SCRIPTED DEMO</text>${grid}<path d="${steps}" fill="none" stroke="#5eead4" stroke-width="3" stroke-linejoin="round"/><circle cx="${xs(0)}" cy="${ys(report.baseline)}" r="5" fill="#5eead4"/><text x="${xs(0)+12}" y="${ys(report.baseline)-10}" fill="#d8fff7" font-size="14">${report.baseline}</text>${marks}${labels}<text x="560" y="379" text-anchor="middle" fill="#b9cce0" font-size="14">Trial index (0 = baseline)</text><circle cx="230" cy="400" r="4" fill="#5eead4"/><text x="242" y="404" fill="#b9cce0" font-size="13">accepted improvement</text><path d="M 485 395 l 10 10 m -10 0 l 10 -10" stroke="#a4b6ca" stroke-width="2"/><text x="505" y="404" fill="#b9cce0" font-size="13">no improvement</text><path d="M 727 395 l 10 10 m -10 0 l 10 -10" stroke="#ffb86b" stroke-width="2"/><text x="747" y="404" fill="#b9cce0" font-size="13">invalid / inconsistent</text></g></svg>\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = runDemo();
  const mode = process.argv[2];
  if (process.argv.length > 3 || (mode && mode !== "--svg")) {
    console.error("Usage: node demo/run.mjs [--svg]");
    process.exitCode = 2;
  } else {
    process.stdout.write(mode === "--svg" ? renderSvg(report) : JSON.stringify(report, null, 2) + "\n");
  }
}
