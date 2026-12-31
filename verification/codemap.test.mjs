import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

const read = name => readFileSync(new URL(name, import.meta.url), "utf8");
const {hosted, local, navigationRetest, providerAudit} = JSON.parse(read("codemap-2026-12-30.json"));
const report = read("CODEMAP_2026-12-30.md");
const fmt = n => n.toLocaleString("en-US");
const sum = a => a.reduce((x,y) => x+y,0);

test("Keep unsupported clients and provider savings unknown", () => {
  assert.equal(hosted.providerUsageRecords, 0);
  assert.equal(hosted.matchedProviderPairs, 0);
  assert.equal(hosted.providerSavings, null);
  assert(report.includes("Hosted token savings are unknown."));
  const cursor = hosted.clients.find(c => c.client === "Cursor");
  assert.equal(cursor.answer, "unverified");
  for (const key of ["operations","calls","arguments","results"]) assert.equal(cursor[key], null);
});

test("The December navigation baseline is not a disabled control and supplies no provider pairs", () => {
  assert.equal(providerAudit.task, hosted.task);
  assert.equal(providerAudit.projectUsageRecords, 0);
  assert.equal(providerAudit.matchedPairs, 0);
  assert.equal(providerAudit.baselineCodeMapAvailable, true);
  assert.equal(providerAudit.offRunPerformed, false);
  assert(hosted.clients.some(c => c.operations?.["workspace.code_map"] > 0));
  assert.deepEqual(providerAudit.clients.map(c => c.client), ["ChatGPT", "Claude", "Gemini"]);
  for(const c of providerAudit.clients) {
    assert.equal(c.status, "unverified");
    for(const key of ["offTotal", "onTotal", "savingsPercent"]) assert.equal(c[key], null);
    assert(report.includes("| "+c.client+" | No control run | No provider total | Unverified |"));
  }
});

test("Reconcile client activity separately from catalog loading", () => {
  const tested = hosted.clients.filter(c => c.answer === "correct");
  assert.deepEqual(tested.map(c => c.client), ["ChatGPT","Claude","Gemini"]);
  assert.deepEqual(tested.map(c => c.operations["workspace.code_map"] ?? 0), [0,1,3]);
  assert.equal(sum(tested.map(c => c.calls)),42);
  assert.equal(hosted.excludedListEvents.count,2);
  assert.equal(hosted.sourceCheck.newFileVersions,0);
  for (const c of tested) {
    assert.equal(sum(Object.values(c.operations)), c.calls);
    assert(!Object.hasOwn(c.operations,"tools.list"));
    const row = report.split("## Live browser test")[1].split(/\r?\n/).find(line => line.startsWith("| "+c.client+" |"));
    const values = [c.operations["workspace.code_map"] ?? 0,c.operations["workspace.read_file"],c.calls,c.arguments,c.results];
    assert(row.endsWith("| "+values.map(fmt).join(" | ")+" |"));
  }
});

test("Reconcile both navigation trials with the original, including the first ChatGPT regression", () => {
  const {firstTrial,final} = navigationRetest;
  const baseline = hosted.clients.filter(c => c.answer === "correct");
  const metrics = c => [c.operations["workspace.read_file"] ?? 0, c.calls, c.arguments + c.results];
  const totals = clients => [0,1,2].map(i=>sum(clients.map(c=>metrics(c)[i])));
  assert.equal(navigationRetest.task,hosted.task);
  assert.equal(navigationRetest.payloadEncoding,hosted.payloadEncoding);
  for (const [name,run] of [["first trial",firstTrial],["final",final]]) {
    assert.equal(run.providerUsageRecords,0);
    assert.equal(run.providerSavings,null);
    assert.equal(run.newFileVersions,0);
    assert.equal(run.excludedListEvents.count,1);
    assert.deepEqual(run.clients.map(c=>c.client),baseline.map(c=>c.client));
    for (const c of run.clients) {
      assert.equal(sum(Object.values(c.operations)),c.calls);
      assert(!Object.hasOwn(c.operations,"tools.list"));
      const cells = [c.operations["workspace.code_map"] ?? 0,...metrics(c)].map(fmt);
      assert(report.includes("| "+c.client+" "+name+" | "+cells.join(" | ")+" |"));
    }
  }
  assert.equal(firstTrial.clients[0].operations["workspace.read_file"],11);
  assert.deepEqual(final.clients.map(c=>c.trace),["direct","direct","embedded in discovery"]);
  assert.deepEqual(final.clients.map(c=>c.operations["workspace.code_map"] ?? 0),[1,1,0]);
  assert.equal(final.clients[2].operations.discover_tools,1);
  assert(final.clients.every(c=>c.answer==="correct"));
  const compare = (label,before,after) => {
    const cells = before.map((n,i)=>fmt(n)+" → "+fmt(after[i]));
    assert(report.includes("| "+label+" | "+cells.join(" | ")+" |"));
  };
  baseline.forEach((c,i)=>compare(c.client,metrics(c),metrics(final.clients[i])));
  const before=totals(baseline),after=totals(final.clients);
  compare("Total",before,after);
  before.forEach((n,i)=>assert(report.includes((100*(n-after[i])/n).toFixed(1)+"%")));
});

test("Recompute local totals and exact answers from each question", () => {
  assert.equal(local.cases.length,13);
  assert.equal(new Set(local.cases.map(c => c.symbol)).size,13);
  for (const [key,result] of Object.entries(local.results)) {
    const rows = local.cases.map(c => c[key]);
    assert(rows.every(r => r.length === 3 && r.every(n => Number.isSafeInteger(n) && n > 0)));
    assert.equal(sum(rows.map(r => r[0])), result.input);
    assert.equal(sum(rows.map(r => r[1])), result.output);
    assert.equal(result.input+result.output, result.total);
    assert.equal(local.cases.filter(c => c[key][2] === c.line).length, result.correct);
    if (key === "unscoped") continue;
    const timing = [result.retrievalMs,...result.inferenceMs].map(ms => fmt(ms)+" ms");
    const cells = [fmt(result.input),fmt(result.output),fmt(result.total),result.correct+"/13",...timing];
    assert(report.includes("| "+cells.join(" | ")+" |"));
  }
});

test("Keep both baselines, regressions and the original ambiguous lookup", () => {
  const {ace,targeted,map,auto,unscoped} = local.results;
  assert.deepEqual([ace.correct,targeted.correct,map.correct,auto.correct,unscoped.correct], [9,9,13,13,12]);
  assert.equal(unscoped.total,1779);
  assert.equal(auto.total-targeted.total,32);
  assert.equal(ace.total-auto.total,4485);
  assert.equal(local.cases.filter(c=> c.auto[0]+c.auto[1]>c.targeted[0]+c.targeted[1]).length,9);
  for (const baseline of [ace,targeted]) for (const variant of [auto,map]) {
    const change = 100*(variant.total-baseline.total)/baseline.total;
    assert(report.includes(Math.abs(change).toFixed(2)+"% "+(change > 0 ? "more" : "fewer")));
  }
});

const {v2Pilot} = JSON.parse(read("codemap-2026-12-30.json"));
const pilotReport = report.split("## CodeMap V2 and ACE V2 pilot")[1];

test("V2 ChatGPT pair counts tool traffic and preserves missing provider data", () => {
  const pair = v2Pilot.browser.ChatGPT;
  assert(pilotReport.includes(v2Pilot.prompt));
  assert.equal(v2Pilot.payloadEncoding, "o200k_base");
  assert.equal(pair.pairs, 1);
  assert.equal(pair.sameSource, true);
  assert.equal(pair.providerSavingsPercent, null);
  const section = pilotReport.split("### ChatGPT on 30 December")[1].split("### Gemini on 31 December")[0];
  const totals = [pair.baseline, pair.v2].map((run,i) => {
    const add = key => sum(run.operations.map(r=>r[key]));
    const calls = add("calls"), args = add("arguments"), results = add("results");
    const reads = run.operations.find(r=>r.name==="workspace.read_file")?.calls ?? 0;
    assert.equal(run.operations.find(r=>r.name==="workspace.code_map").results, [519,674][i]);
    assert.equal(run.criteriaMet, 4);
    assert.equal(run.newFileVersions, 0);
    assert.equal(run.listEvents, 0);
    assert.equal(run.providerRecords, 0);
    assert.equal(run.providerTotal, null);
    const cells = [["Current CodeMap","V2 pilot"][i], calls, reads, fmt(args), fmt(results), fmt(args+results), "4/4", "Unknown"];
    assert(section.includes("| "+cells.join(" | ")+" |"));
    return args+results;
  });
  assert.deepEqual(totals, [10575,687]);
  const saved=totals[0]-totals[1];
  assert(section.includes(fmt(saved)+" ("+(100*saved/totals[0]).toFixed(1)+"%)"));
});

test("Gemini kept two calls, switched from a full read to search and supplied no model usage", () => {
  const pair = v2Pilot.browser.Gemini;
  const section = pilotReport.split("### Gemini on 31 December")[1].split("### Claude on 31 December")[0];
  assert.equal(pair.date, "2026-12-31");
  assert.equal(pair.mode, "Auto");
  assert.equal(pair.pairs, 1);
  assert.equal(pair.sameSource, true);
  assert.equal(pair.providerSavingsPercent, null);
  const totals = [pair.baseline, pair.v2].map((run,i) => {
    assert.equal(run.providerRecords, 0);
    assert.equal(run.providerTotal, null);
    assert.equal(run.newFileVersions, 0);
    assert.equal(run.listEvents, 0);
    assert.equal(run.criteriaMet, 4);
    const names = run.operations.map(o=>o.name);
    assert.deepEqual(names, ["workspace.code_map",i ? "workspace.search" : "workspace.read_file"]);
    assert.deepEqual(run.operations.map(o=>o.calls), [1,1]);
    assert.deepEqual(run.operations.map(o=>o.results), i ? [674,111] : [519,2826]);
    const add = key => sum(run.operations.map(o=>o[key]));
    const args = add("arguments"), results = add("results");
    const reads = run.operations.find(o=>o.name==="workspace.read_file")?.calls ?? 0;
    const row = [i ? "V2 pilot" : "Current CodeMap",add("calls"),reads,fmt(args),fmt(results),fmt(args+results),"4/4","Unknown"];
    assert(section.includes("| "+row.join(" | ")+" |"));
    return args+results;
  });
  assert.deepEqual(totals,[3362,799]);
  const difference = totals[0]-totals[1];
  assert(section.includes(fmt(difference)+" ("+(100*difference/totals[0]).toFixed(1)+"%)"));
});

test("Claude used two different routes and reported no provider totals", () => {
  const pair = v2Pilot.browser.Claude;
  const section = pilotReport.split("### Claude on 31 December")[1].split("### Repeat the pilot")[0];
  assert.match(v2Pilot.claudeStatus, /Message limit delayed/);
  assert.match(v2Pilot.claudeStatus, /One matched pair completed/);
  assert.equal(pair.date, "2026-12-31");
  assert.equal(pair.mode, "Sonnet 5.6 Medium");
  assert(section.includes(pair.mode));
  assert.equal(pair.pairs, 1);
  assert.equal(pair.sameSource, true);
  assert.equal(pair.providerSavingsPercent, null);
  const expected = [
    [["workspace.code_map", 1, 9, 519], ["workspace.read_file", 1, 8, 2826]],
    [["get_mcp_connection_status", 1, 1, 119], ["discover_tools", 1, 8, 1323]],
  ];
  const totals = [pair.baseline, pair.v2].map((run,i) => {
    assert.equal(run.criteriaMet, 4);
    assert.equal(run.newFileVersions, 0);
    assert.equal(run.listEvents, 0);
    assert.equal(run.providerRecords, 0);
    assert.equal(run.providerTotal, null);
    assert.deepEqual(run.operations.map(o => [o.name, o.calls, o.arguments, o.results]), expected[i]);
    const add = key => sum(run.operations.map(o => o[key]));
    const args = add("arguments"), results = add("results");
    const reads = run.operations.find(o => o.name === "workspace.read_file")?.calls ?? 0;
    const row = [i ? "V2 pilot" : "Current CodeMap", add("calls"), reads, fmt(args), fmt(results), fmt(args+results), "4/4", "Unknown"];
    assert(section.includes("| "+row.join(" | ")+" |"));
    return args+results;
  });
  assert.deepEqual(totals, [3362,1451]);
  const difference = totals[0]-totals[1];
  assert(section.includes(fmt(difference)+" ("+(100*difference/totals[0]).toFixed(1)+"%)"));
  assert.match(section, /no separate CodeMap call/i);
  assert.match(section, /model-token and cost savings remain unknown/i);
});

test("V2 pilot keeps six missing provider reports separate from the earlier audit", () => {
  assert.equal(v2Pilot.rollout, "trial ended, original service restored");
  const pairs = Object.values(v2Pilot.browser);
  assert.equal(pairs.length, 3);
  for (const pair of pairs) {
    assert.equal(pair.providerSavingsPercent, null);
    for (const run of [pair.baseline, pair.v2]) {
      assert.equal(run.providerTotal, null);
      assert.equal(run.providerRecords, 0);
    }
  }
  assert.match(pilotReport, /All six measurement windows had zero provider reports/);
});

test("V2 keeps slower lookups and a single reusable file baseline visible", () => {
  const s=v2Pilot.staging;
  assert.equal(s.symbols.length, 4);
  s.symbols.forEach((name,i)=>{
    assert.equal(s.equalOrderedParameters[i],true);
    assert(s.signatureMs[i]>s.fileMs[i]);
    assert(s.initialSignatureMs[i]>s.initialFileMs[i]);
    const row=[name,fmt(s.fileBytes[i]),fmt(s.signatureBytes[i]),s.fileMs[i],s.signatureMs[i]];
    assert(pilotReport.includes("| "+row.join(" | ")+" |"));
  });
  assert(s.outline.ms>s.fileMs[0]);
  assert(pilotReport.includes(s.outline.ms+" ms and "+fmt(s.outline.bytes)+" bytes"));
  for(const pair of [s.guideBytes,s.discoveryBytes]){
    assert(pilotReport.includes(pair.map(fmt).join(" to ")+" bytes"));
  }
});
