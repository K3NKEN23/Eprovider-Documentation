import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {compare, data, render} from "./render-reads.mjs";

const read=file=>readFileSync(new URL(file,import.meta.url),"utf8").replaceAll("\r\n","\n");
const chart=read("reads-2026-12-19.svg");
const report=read("READS_2026-12-19.md");
const fmt=n=>n.toLocaleString("en-US");

test("pilot, earlier evidence and production confirmations agree with the graph and report",()=>{
  const {groups,local}=compare(data);
  assert.equal(local,2173);
  assert.deepEqual(groups.map(g=>g.map(r=>r.after)),[[1359,2669],[1363,2673]]);
  assert.deepEqual(data.reconciliation.final,{events:30,arguments:885,results:55860});
  assert.deepEqual(data.reconciliation.prior,{events:18,arguments:535,results:44118});
  assert.equal(chart,render(data));
  for(const [i,group] of groups.entries()) for(const row of group) {
    const match=r=>r.client===row.client && r.depth===(i?"root":"omitted");
    const before=data.before.find(match),after=data.after.find(match);
    const calls=[after.tree,after.manifest].map(([a,r])=>fmt(a+r));
    const values=[row.client,i?"1":"Omitted",fmt(row.before),...calls,fmt(row.after),row.reduction+"%",fmt(before.bytes)+" → "+fmt(after.bytes)];
    assert.ok(report.includes("| "+values.join(" | ")+" |"));
    assert.ok(chart.includes("−"+row.reduction+"%"));
    if(i) assert.ok(report.includes((Math.abs(row.after-local)*100/local).toFixed(1)+"% "+(row.after>local?"more":"fewer")));
  }
});

test("missing counts, mismatched calls, hidden probe failures and model usage claims fail validation",()=>{
  for(const change of [
    x=>x.after.pop(), x=>x.before[0].tree.reverse(), x=>x.after[2].client="ChatGPT",
    x=>x.after[0].manifest[1]=null, x=>x.promoted[0].tree[1]++, x=>x.promoted[1].matched=false,
    x=>x.probes[1].exact=true, x=>x.providerTokens=0, x=>x.cost=0, x=>x.snapshot.stable=false,
    x=>x.localRoot.manifest[1]++, x=>x.reconciliation.final.results++, x=>x.after[2].bytes++
  ]) {
    const copy=structuredClone(data);
    change(copy);
    assert.throws(()=>compare(copy));
  }
});

test("published artifacts exclude project and connection identifiers and active content",()=>{
  assert.doesNotMatch(chart,/<script|foreignObject|href=|onload=/i);
  assert.doesNotMatch(report+chart+JSON.stringify(data),/[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}|connection_ref|project_id|[a-z]:\\users\\|\/\.env\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i);
});
