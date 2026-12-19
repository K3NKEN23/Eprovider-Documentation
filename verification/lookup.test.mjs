import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { data, render, summarize } from "./render-lookup.mjs";

const read = file => readFileSync(new URL(file,import.meta.url),"utf8").replaceAll("\r\n","\n");
const report = read("LOOKUP_2026-12-19.md");
const chart = read("lookup-2026-12-19.svg");
const percent = (n,d) => (Math.abs(n-d)*100/d).toFixed(1)+"%";
const number = n => n.toLocaleString("en-US");

test("one lookup per client and depth reconciles with the production window",()=>{
  const [full,root]=summarize(data);
  assert.deepEqual(data.reconciliation.controlled,{events:8,arguments:236,results:24202});
  assert.deepEqual(data.reconciliation.dashboard,{events:12,arguments:354,results:37242});
  assert.equal(data.reference.runsPerStrategy,3);
  assert.equal(data.reference.environment,"local");
  assert.equal(data.reference.server,"@modelcontextprotocol/server-filesystem@2.5.0");
  assert.deepEqual([full.production.total,root.production.total],[8897,3322]);
  assert.deepEqual([full.reference.total,root.reference.total],[8141,2173]);
  assert.equal(full.production.manifest,root.production.manifest);
  assert.equal(full.reference.manifest,root.reference.manifest);
  for(const [index,label] of [[0,"Recursive"],[1,"Root only"]]){
    const {reference,production}=[full,root][index];
    assert.ok(production.total>reference.total);
    assert.ok(report.includes(percent(production.total,reference.total)+" more"));
    for(const [name,row,n] of [["Filesystem MCP · local script",reference,3],["EProvider · ChatGPT web",production,1],["EProvider · Claude web",production,1]]){
      const line=["",name,label,number(row.tree),number(row.manifest),"**"+number(row.total)+"**",n+"/"+n,""].join(" | ").trim();
      assert.ok(report.includes(line),line);
    }
  }
  for(const kind of ["production","reference"]){
    assert.ok(root[kind].total<full[kind].total);
    assert.ok(report.includes(percent(root[kind].total,full[kind].total)));
  }
});

test("missing values, mixed clients, errors and unsupported billing figures fail closed",()=>{
  for(const mutate of [
    x=>x.production.pop(), x=>x.production[0].tree[0]=null, x=>x.production[1].client="ChatGPT",
    x=>x.reference.rows[1].matched=false, x=>x.production[0].matched=false,
    x=>x.production[0].tree[1]++, x=>x.reconciliation.dashboard.results++,
    x=>x.cost=0, x=>x.providerTokens=0, x=>x.snapshot.stable=false
  ]){
    const record=structuredClone(data);
    mutate(record);
    assert.throws(()=>summarize(record));
  }
});

test("chart is reproducible and public records omit connection and project identifiers",()=>{
  assert.equal(chart.trim(),render(data).trim());
  assert.doesNotMatch(chart,/<script|foreignObject|href=|onload=/i);
  assert.doesNotMatch(report+chart+JSON.stringify(data),/[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}|connection_ref|project_id|[a-z]:\\users\\|\/\.env\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i);
});
