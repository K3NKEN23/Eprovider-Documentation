import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {bytes,stats,matched,synthetic} from "./benchmark-ace-mixed.mjs";
test("UTF-8 JSON boundary and signed regressions",()=>{
  assert.equal(bytes("é"),4);
  assert.deepEqual(stats([-10,2,4,8]),{n:4,mean:1,median:3,p95:8});
  assert.ok(synthetic().larger_patch_count>0);
});
test("deterministic synthetic evidence carries no provider or cost claims",()=>{
  const saved=JSON.parse(readFileSync(new URL("./ace-evidence-2026-12-19.json",import.meta.url),"utf8"));
  assert.deepEqual(saved.synthetic,synthetic());
  assert.equal(saved.synthetic.provider_input_tokens,null);
  assert.equal(saved.synthetic.provider_output_tokens,null);
  assert.equal(saved.synthetic.cost,null);
});
test("reject missing counts, duplicates and unmatched conditions; retain failures",()=>{
  const rows=Array.from({length:180},(_,i)=>({task:1+Math.floor(i/6),rep:1+Math.floor(i%6/2),mode:i%2?"ace":"full",
    conditions:"1".repeat(64),success:i>1,boundaryPass:i!==0,input:123,output:12,costUSD:1,latencyMs:20,bytes:90,calls:3,retries:0}));
  assert.equal(matched(rows).full.cost_per_success_usd,90/89);
  assert.equal(matched(rows).full.boundary_failures,1);
  assert.equal(matched(rows).full.breakdown.cachedInput,null);
  const reports=matched([{...rows[0],cachedInput:15,costUSD:null},...rows.slice(1)]);
  assert.equal(reports.full.breakdown.cachedInput.n,1);
  assert.equal(reports.full.cost_per_success_usd,null);
  assert.equal(reports.paired_cost_usd,null);
  assert.equal(reports.paired_outcomes.boundary_failures,1);
  assert.throws(()=>matched([{...rows[0],reasoning:22},...rows.slice(1)]));
  assert.throws(()=>matched(rows.slice(1)));
  for (const change of [{input:null},{conditions:"2".repeat(64)},{mode:"ace"}]) {
    assert.throws(()=>matched([{...rows[0],...change},...rows.slice(1)]));
  }
});

import {adaptive} from "./benchmark-ace-mixed.mjs";
import {syntheticPatchBenchmark} from "./benchmark-mcp-payload.mjs";

test("reconcile original evidence independently with the anonymous rerun",()=>{
  const e=JSON.parse(readFileSync(new URL("./ace-evidence-2026-12-19.json",import.meta.url)));
  assert.deepEqual(e.original_synthetic,syntheticPatchBenchmark());
  assert.match(e.live.revision,/^sha256:[a-f0-9]{64}$/);
  assert.equal(e.original_live.catalog_revision,e.live.revision);
  assert.equal(e.original_live.full.tool_count,e.live.count);
  assert.equal(e.production_release,false);
});
test("portable selection reproduces every larger patch and the private fixture byte summary",()=>{
  const e=JSON.parse(readFileSync(new URL("./ace-evidence-2026-12-19.json",import.meta.url)));
  const a=adaptive();
  assert.deepEqual(e.adaptive_payloads,a);
  assert.deepEqual(a.selected_bytes,e.local_write_trials.summary.adaptive.bytes);
  for(const {write,read_write} of e.isolated_reruns){
    assert.deepEqual(write.summary.adaptive.bytes,a.selected_bytes);
    assert.equal(write.raw_regressions,30);
    assert.equal(write.adaptive_regressions,0);
    assert.equal(read_write.equal_files,90);
    assert.equal(read_write.provider_input_tokens,null);
  }
  assert.equal(a.larger_patches.length,30);
  assert.equal(a.selected_full,30);
  assert.equal(a.selected_patch,60);
  assert.equal(a.larger_selections,0);
  assert.equal(a.equal_files,90);
  assert.equal(a.provider_input_tokens,null);
  assert.equal(a.provider_output_tokens,null);
  assert.equal(a.cost,null);
});
