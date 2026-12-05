import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Only the explicitly reviewed public snapshot is read. No network or private data.
export function renderSnapshot(s){
 const n=v=>String(v);
 const inv=s.investigations.proof_of_concept+s.investigations.external_method_review;
 const meas=s.measurement_records.whole_construction+s.measurement_records.partial_graph;
 const cards=[
 [n(inv),"Research records","45 PoCs + 1 method review"],
 [n(s.generations.registered),"Registered generations",`${s.generations.complete} complete · ${s.generations.failed} failed`],
 [n(meas),"Measurement records","110 whole + 7 partial"],
 [n(s.generations.promoted),"Marked promoted","Includes seed promotions"]
 ];
 const tiles=cards.map((c,i)=>{const x=32+i*266;return `<rect x="${x}" y="102" width="258" height="116" rx="12" fill="#1b3045" stroke="#39556b"/><text x="${x+18}" y="147" font-size="37" fill="#80f0db" font-weight="bold">${c[0]}</text><text x="${x+18}" y="178" font-size="16" fill="#eaf3fc" font-weight="bold">${c[1]}</text><text x="${x+18}" y="201" font-size="12" fill="#a6bfd3">${c[2]}</text>`;}).join("");
 const ds=s.reported_design_routes;
 const series=[["Design calls",ds.calls],["Saved proposals",ds.saved_proposals],["Qualified builds",ds.qualified_builds],["Completed generations",ds.completed_generations],["Promoted generations",ds.promoted_generations]];
 const bars=series.map(([label,value],i)=>{const y=302+i*32;return `<text x="574" y="${y+11}" fill="#c6d6e7" font-size="13">${label}</text><rect x="748" y="${y}" width="278" height="13" rx="5" fill="#293d51"/><rect x="748" y="${y}" width="${(278*value/ds.calls).toFixed(2)}" height="13" rx="5" fill="${i===4?"#5eead4":"#83acc9"}"/><text x="1057" y="${y+11}" fill="#f1f7fc" font-size="14" text-anchor="end">${value}</text>`;}).join("");
 const w=472*s.generations.complete/s.generations.registered;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="548" viewBox="0 0 1120 548" role="img" aria-labelledby="title desc"><title id="title">Documented research activity: 6 December 2026</title><desc id="desc">46 research records, 57 registered generations (55 complete, 2 failed), 117 measurement records and 39 generation promotions. Aggregate counts for two reported design routes: 53 calls, 44 proposals, 34 qualified builds, 34 completed and 22 promoted generations. Not competition performance.</desc><rect width="1120" height="548" rx="20" fill="#101e30"/><g font-family="Arial, Helvetica, sans-serif"><text x="32" y="46" fill="#f1f7fc" font-size="29" font-weight="bold">Research activity</text><text x="32" y="73" fill="#a6bfd3" font-size="15">Documented internal aggregates · curated public snapshot · no competition scores</text><text x="1088" y="46" text-anchor="end" fill="#80f0db" font-size="13" font-weight="bold">2026-12-06 JST</text>${tiles}<rect x="32" y="238" width="524" height="254" rx="13" fill="#172b3e" stroke="#39556b"/><rect x="568" y="238" width="520" height="254" rx="13" fill="#172b3e" stroke="#39556b"/><text x="52" y="273" fill="#f1f7fc" font-size="19" font-weight="bold">Generation record status</text><text x="52" y="303" fill="#a6bfd3" font-size="13">Registered records · not solver wins</text><rect x="52" y="324" width="472" height="24" rx="6" fill="#f4b67d"/><rect x="52" y="324" width="${w.toFixed(2)}" height="24" rx="6" fill="#5eead4"/><rect x="52" y="370" width="12" height="12" rx="3" fill="#5eead4"/><text x="72" y="381" fill="#eaf3fc" font-size="14">${s.generations.complete} complete</text><rect x="270" y="370" width="12" height="12" rx="3" fill="#f4b67d"/><text x="290" y="381" fill="#eaf3fc" font-size="14">${s.generations.failed} failed</text><path d="M 52 403 H 524" stroke="#39556b"/><text x="52" y="428" fill="#a6bfd3" font-size="13">Documented dashboard render time (one observation)</text><text x="52" y="465" fill="#eaf3fc" font-size="23" font-weight="bold">${s.dashboard_benchmark.cold_wall_seconds.toFixed(2)} s</text><text x="130" y="465" fill="#a6bfd3" font-size="13">cold</text><text x="267" y="465" fill="#80f0db" font-size="23" font-weight="bold">${s.dashboard_benchmark.cached_wall_seconds.toFixed(2)} s</text><text x="345" y="465" fill="#a6bfd3" font-size="13">cached</text><text x="588" y="273" fill="#f1f7fc" font-size="19" font-weight="bold">Design-route activity</text><text x="588" y="291" fill="#a6bfd3" font-size="12">Two reported routes combined · calls include retries</text>${bars}<text x="588" y="480" fill="#a6bfd3" font-size="12">Counts have different units; not a conversion funnel.</text><text x="32" y="523" fill="#a6bfd3" font-size="13">Promotion is an internal research decision, not evidence of a leaderboard improvement. Snapshot definitions in docs/research-snapshot.md.</text></g></svg>\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = JSON.parse(readFileSync(new URL("../data/research-snapshot.json", import.meta.url), "utf8"));
  process.stdout.write(renderSnapshot(data));
}
