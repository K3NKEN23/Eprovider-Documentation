// Node 22. Synthetic data only. No accounts, project identifiers or API keys.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { performance } from "node:perf_hooks";

export const cases = [
  [1, 1, "OAK"], [8, 3, "BLUE"], [16, 16, "MAPLE"], [24, 1, "MOON"],
  [32, 17, "ORBIT"], [48, 33, "RIVER"], [64, 64, "MINT"], [80, 21, "STAR"]
].map(([lines, position, answer], id) => {
  const match = 'release_code = "' + answer + '"';
  const source = Array.from({length:lines}, (_, i) => i + 1 === position ? match :
    'section_' + (i+1) + ' = "Sample content for chapter ' + (i+1) + '"').join("\n");
  return {id, lines, position, answer, full:source, targeted:match};
});

export function prompt(data) {
  return {
    model:"ace-local", temperature:0, stream:false, max_tokens:12, seed:42,
    messages:[{role:"user", content:
      "Read the following source data. What is the value of release_code? Answer with only that single word, without quotes or punctuation.\n" +
      data + "\nWhat is the value of release_code?"}]
  };
}

export function summarize(rows, tasks=cases, request=(item,key)=>prompt(item[key])) {
  assert.equal(rows.length,4*tasks.length);
  const groups = {};
  for (const method of ["full","targeted"]) {
    const values = rows.filter(r => r.method === method);
    assert.equal(values.length, tasks.length * 2);
    for (const item of tasks) {
      const pair = values.filter(r => r.id === item.id);
      assert.deepEqual(pair.map(r => r.round).sort(), [1,2]);
      assert.deepEqual(pair.map(r => r.order).sort(), [1,2]);
      for (const r of pair) {
        assert.equal(typeof r.correct,"boolean");
        assert.equal(r.order, (item.id + r.round + Number(method==="targeted")) % 2 ? 1 : 2);
        assert.equal(r.bytes, Buffer.byteLength(JSON.stringify(request(item,method))));
        for (const key of ["input","output","ms"]) assert.ok(Number.isSafeInteger(r[key]) && r[key]>=0);
        assert.ok(r.input>0);
        assert.equal(r.total, r.input + r.output);
      }
    }
    const sum = field => values.reduce((n,r)=>n + Number(r[field]),0);
    const times = values.map(r=>r.ms).sort((a,b)=>a-b);
    groups[method] = { requests:values.length, input:sum("input"), output:sum("output"), total:sum("total"),
      correct:sum("correct"), bytes:sum("bytes"), medianMs:(times[7]+times[8])/2 };
  }
  const saved = groups.full.total - groups.targeted.total;
  return {...groups, saved, percent:Number((100 * saved / groups.full.total).toFixed(1))};
}

export async function compare(fixtures=cases) {
  const rows=[];
  for (const round of [1,2]) for (const item of cases) {
    const methods = ["full","targeted"];
    if ((item.id+round)%2===0) methods.reverse();
    for (const [i,method] of methods.entries()) {
      const data=fixtures[item.id][method];
      assert.equal(data,item[method],"Unexpected fixture content");
      const body=JSON.stringify(prompt(data));
      const start=performance.now();
      const res=await fetch("http://127.0.0.1:18277/v1/chat/completions",{
        method:"POST",redirect:"error",headers:{"Content-Type":"application/json"},body,
        signal:AbortSignal.timeout(120000)
      });
      assert.ok(res.ok, "Local inference failed");
      const {usage,choices}=await res.json();
      const ms=Math.round(performance.now()-start);
      rows.push({round,id:item.id,method,order:i+1,bytes:Buffer.byteLength(body),ms,
        input:usage.prompt_tokens,output:usage.completion_tokens,total:usage.total_tokens,
        correct:choices[0].message.content.trim()===item.answer});
    }
  }
  return {rows, summary:summarize(rows)};
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  if (process.argv[2]==="--check") {
    const report=JSON.parse(readFileSync(new URL("./context-2026-12-19.json",import.meta.url)));
    assert.deepEqual(summarize(report.rows),report.summary);
    const { edits,editBody }=await import("./compare-edits.mjs");
    assert.deepEqual(summarize(report.editRows,edits,(item,key)=>editBody(item,item[key])),report.editSummary);
    console.log(report.editSummary);
    console.log(report.summary);
  } else {
    console.log(JSON.stringify(await compare(),null,2));
  }
}
