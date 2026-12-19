import assert from "node:assert/strict";
import { test } from "node:test";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cases, summarize } from "./compare-context.mjs";
import { edits, editBody } from "./compare-edits.mjs";

const read = name => readFileSync(new URL(name,import.meta.url),"utf8").replaceAll("\r\n","\n");
const result = JSON.parse(read("context-2026-12-19.json"));

test("both reports preserve all attempts, runtime totals and original inputs", () => {
  assert.equal(result.hostedProviderUsage,null);
  assert.deepEqual(summarize(result.rows),result.summary);
  assert.deepEqual(summarize(result.editRows,edits,(item,key)=>editBody(item,item[key])),result.editSummary);
  for (const item of [...cases,...edits]) {
    assert.equal(item.full.split("\n").filter(line=>line===item.targeted).length,1);
  }
  assert.equal(result.summary.saved,7180);
  assert.equal(result.editSummary.saved,5754);
  assert.equal(result.resultBytes.full.length,cases.length);
  assert.equal(result.resultBytes.targeted.length,cases.length);
  assert.ok(result.resultBytes.targeted[0]>result.resultBytes.full[0]);
  assert.ok(result.summary.full.medianMs<result.summary.targeted.medianMs);
});

test("the equal edit scores include both improvements and regressions", () => {
  const counts={both:0,full:0,targeted:0,neither:0};
  for (const round of [1,2]) for (const {id} of edits) {
    const pair=result.editRows.filter(row=>row.round===round && row.id===id);
    for (const row of pair) {
      assert.ok(["patch","full","rejected"].includes(row.write));
      assert.equal(row.write!=="rejected",row.correct);
      if (row.method==="full") assert.notEqual(row.write,"patch");
    }
    const passed=pair.filter(row=>row.correct);
    counts[passed.length===2?"both":passed[0]?.method ?? "neither"]++;
  }
  assert.deepEqual(counts,{both:4,full:4,targeted:4,neither:4});
});

test("missing, duplicated or malformed measurements fail validation",()=>{
  const rows=structuredClone(result.rows);
  assert.throws(()=>summarize(rows.slice(1)));
  assert.throws(()=>summarize([...rows.slice(1),rows[1]]));
  rows[0].total++;
  assert.throws(()=>summarize(rows));
});

for(const [name,flags] of [["context",[]],["edits",["--edits"]]]) {
  test(name+" chart matches the recorded numbers",()=>{
    const script=fileURLToPath(new URL("render-context.mjs",import.meta.url));
    const svg=execFileSync(process.execPath,[script,...flags],{encoding:"utf8"});
    assert.equal(svg.trim(),read(name+"-2026-12-19.svg").trim());
    assert.doesNotMatch(svg,/<script|foreignObject|href=|onload=/i);
  });
}
