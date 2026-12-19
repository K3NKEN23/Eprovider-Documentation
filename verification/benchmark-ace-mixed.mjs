// Public measurement utility. Node 22+. Never takes a credential.
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";

export const bytes = value => Buffer.byteLength(JSON.stringify(value),"utf8");
export function stats(xs) {
  if (!xs.length || xs.some(n=>!Number.isFinite(n))) throw Error("Expected finite observations");
  const x=[...xs].sort((a,b)=>a-b), m=Math.floor(x.length/2);
  return { n:x.length, mean:x.reduce((a,b)=>a+b,0)/x.length,
    median:x.length%2 ? x[m] : (x[m-1]+x[m])/2, p95:x[Math.ceil(x.length*.95)-1] };
}
export function fixture(index) {
  const count=index%3===0 ? 2 : index%3===1 ? 120 : 2000;
  const line=index%count;
  const original=Array.from({length:count},(_,i)=>"export const item"+i+" = 'Café "+index+" • "+i+"';");
  const content=original.join("\n");
  const old_text=original[line],new_text=old_text.replace("Café","Studio");
  original[line]=new_text;
  const expected_checksum=createHash("sha256").update(content).digest("hex");
  const path="src/items.ts";
  return {content,expected:original.join("\n"),
    full:{path,expected_checksum,content:original.join("\n")},
    patch:{path,expected_checksum,edits:[{old_text,new_text}]}};
}
export function synthetic() {
  const full=[],patch=[];
  for(let rep=0;rep<3;rep++) for(let i=0;i<30;i++) {
    const f=fixture(i);
    const {old_text,new_text}=f.patch.edits[0];
    assert.equal(f.content.split(old_text).length,2);
    assert.equal(f.content.replace(old_text,()=>new_text),f.full.content);
    full.push(bytes(f.full));patch.push(bytes(f.patch));
  }
  const delta=full.map((x,i)=>x-patch[i]);
  return {scope:"synthetic_write_arguments_only",tasks:30,repetitions:3,full_bytes:stats(full),
    patch_bytes:stats(patch),paired_bytes_avoided:stats(delta),larger_patch_count:delta.filter(x=>x<0).length,
    equal_files:delta.length,provider_input_tokens:null,provider_output_tokens:null,cost:null};
}
// Independent byte comparator. Does not call the platform or authorize a write.
export function adaptive() {
  const sizes=[], excess=[], larger=[];
  let full=0;
  for(let rep=1;rep<=3;rep++) for(let i=0;i<30;i++) {
    const f=fixture(i), {old_text,new_text}=f.patch.edits[0];
    assert.equal(f.full.expected_checksum,createHash("sha256").update(f.content).digest("hex"));
    assert.equal(f.patch.expected_checksum,f.full.expected_checksum);
    assert.equal(f.content.split(old_text).length,2);
    assert.equal(f.content.replace(old_text,()=>new_text),f.full.content);
    const a=bytes(f.full), b=bytes(f.patch);
    if(b>a) larger.push({task:i+1,rep,extra_bytes:b-a});
    if(a<=b) full++;
    const selected=Math.min(a,b);
    sizes.push(selected);
    excess.push(selected-a);
  }
  return {scope:"synthetic_minimum_arguments_only",tasks:30,repetitions:3,selected_full:full,
    selected_patch:sizes.length-full,selected_bytes:stats(sizes),larger_patches:larger,
    larger_selections:excess.filter(x=>x>0).length,equal_files:sizes.length,
    provider_input_tokens:null,provider_output_tokens:null,cost:null};
}

export async function live() {
  const r=await fetch("https://supa.eprovider.site/mcp",{
    method:"POST",redirect:"error",signal:AbortSignal.timeout(15000),
    headers:{"Content-Type":"application/json","Accept":"application/json, text/event-stream","User-Agent":"EProvider-Verification/1.0"},
    body:JSON.stringify({jsonrpc:"2.0",method:"tools/list",params:{},id:1})
  });
  if(!r.ok) throw Error("Anonymous discovery HTTP "+r.status);
  const {result}=await r.json();
  if (!Array.isArray(result?.tools) || !result.tools.length) throw Error("Invalid catalog");
  const names=new Set(result.tools.map(t=>t.name));
  assert.equal(names.size,result.tools.length);
  const revision=result._meta?.["eprovider.site/catalog"]?.revision;
  return {scope:"anonymous_metadata_only",count:names.size,
    revision:/^sha256:[0-9a-f]{64}$/.test(revision) ? revision : null,
    skills_list:names.has("skills_list"),skills_read:names.has("skills_read")};
}

// Import only de-identified per-trial aggregates from a separately authorized harness.
// Counts include retries. This verifies structure and pairing, never provider provenance.
export function matched(rows) {
  if(!Array.isArray(rows) || rows.length!==180) throw Error("Require 30 tasks × 3 repetitions × 2 modes");
  const pairs=new Map();
  const optional=["cachedInput","cacheWrite","reasoning"];
  for(const r of rows) {
    if(!["full","ace"].includes(r.mode) || !Number.isInteger(r.task) || r.task<1 || r.task>30 ||
      !Number.isInteger(r.rep) || r.rep<1 || r.rep>3 || !/^[0-9a-f]{64}$/.test(r.conditions) ||
      typeof r.success!=="boolean" || typeof r.boundaryPass!=="boolean" ||
      !["input","output","calls","retries","latencyMs","bytes"].every(k=>Number.isSafeInteger(r[k])&&r[k]>=0) ||
      optional.some(k=>r[k]!=null && (!Number.isSafeInteger(r[k]) || r[k]<0)) ||
      (r.cachedInput??0)>r.input || (r.cacheWrite??0)>r.input || (r.reasoning??0)>r.output ||
      !(r.costUSD===null || Number.isFinite(r.costUSD)&&r.costUSD>=0)) throw Error("Invalid trial");
    const key=r.task+"-"+r.rep;
    const p=pairs.get(key)||{};
    if (p[r.mode]) throw Error("Duplicate trial");
    p[r.mode]=r;pairs.set(key,p);
  }
  const all=[...pairs.values()];
  if(all.some(p=>p.full.conditions!==p.ace.conditions))throw Error("Mismatched conditions");
  const metrics=["input","output","calls","retries","latencyMs","bytes"];
  const summarize=mode=>{
    const rs=all.map(p=>p[mode]),successes=rs.filter(r=>r.success).length;
    const breakdown=Object.fromEntries(optional.map(k=>{
      const present=rs.map(r=>r[k]).filter(v=>v!=null);
      return [k,present.length ? stats(present) : null];
    }));
    return {successes,breakdown,success_rate:successes/rs.length,boundary_failures:rs.filter(r=>!r.boundaryPass).length,
      cost_per_success_usd:!successes || rs.some(r=>r.costUSD===null) ? null : rs.reduce((a,r)=>a+r.costUSD,0)/successes,
      ...Object.fromEntries(metrics.map(k=>[k,stats(rs.map(r=>r[k]))]))};
  };
  return {scope:"imported_aggregates_unverified",full:summarize("full"),ace:summarize("ace"),
    paired_outcomes:{regressions:all.filter(p=>p.full.success&&!p.ace.success).length,
      gains:all.filter(p=>!p.full.success&&p.ace.success).length,
      boundary_failures:all.filter(p=>!p.full.boundaryPass||!p.ace.boundaryPass).length},
    paired_cost_usd:all.some(p=>p.full.costUSD===null||p.ace.costUSD===null) ? null :
      stats(all.map(p=>p.full.costUSD-p.ace.costUSD)),
    paired_full_minus_ace:Object.fromEntries(metrics.map(k=>[k,stats(all.map(p=>p.full[k]-p.ace[k]))]))};
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const mode=process.argv[2];
  if (!["--live","--synthetic-patch","--adaptive","--matched"].includes(mode)) throw Error("Choose --live, --synthetic-patch, --adaptive or --matched <file>");
  console.log(JSON.stringify(mode==="--live" ? await live() : mode==="--adaptive" ? adaptive() : mode==="--matched"
    ? matched(JSON.parse(readFileSync(process.argv[3],"utf8"))) : synthetic(),null,2));
}
