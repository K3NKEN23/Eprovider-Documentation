import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
import {data as baseline, summarize} from "./render-lookup.mjs";

export const data = JSON.parse(readFileSync(new URL("reads-2026-12-19.json",import.meta.url)));
const fmt = n => n.toLocaleString("en-US");
const total = r => r.tree[0]+r.tree[1]+r.manifest[0]+r.manifest[1];
const one = (rows,client,depth) => {
  const found=rows.filter(r=>r.depth===depth && r.client===client);
  assert.equal(found.length,1);
  return found[0];
};

export function compare(record) {
  const checked=summarize(baseline);
  for(const key of ["task","expected","encoding","unit","columns","snapshot","date","providerTokens","cost"])
    assert.deepEqual(record[key],baseline[key]);
  assert.equal(record.before.length,4);
  assert.equal(record.after.length,4);
  assert.equal(record.promoted.length,2);
  assert.deepEqual(record.localRoot,baseline.reference.rows.find(r=>r.listing==="list_directory"));
  assert.deepEqual(record.probes.map(p=>[p.client,p.attempt,p.exact]),[
    ["ChatGPT","initial",true],["Claude","initial",false],["Claude","revised",true],["ChatGPT","revised",true]
  ]);
  for(const row of [...record.before,...record.after,...record.promoted]) {
    assert.equal(row.matched,true);
    assert.ok(Number.isSafeInteger(row.bytes) && row.bytes>0);
    for(const p of [row.tree,row.manifest]) {
      assert.equal(p.length,2);
      assert.ok(p.every(n=>Number.isSafeInteger(n) && n>0));
    }
  }
  const {prior,controlled,confirmation,final}=record.reconciliation;
  for(const [group,rows] of [[controlled,record.after],[confirmation,record.promoted]]){
    const calls=rows.flatMap(r=>[r.tree,r.manifest]);
    assert.deepEqual(group,{events:calls.length,arguments:calls.reduce((n,p)=>n+p[0],0),results:calls.reduce((n,p)=>n+p[1],0)});
  }
  for(const k of ["events","arguments","results"])
    assert.equal(prior[k]+controlled[k]+confirmation[k],final[k]);
  const groups=["omitted","root"].map((depth,i)=>["ChatGPT","Claude"].map(client=>{
    const before=one(record.before,client,depth),after=one(record.after,client,depth);
    const historical=baseline.production.find(r=>r.client===client&&r.listing===(i?"root":"recursive"));
    for(const key of ["tree","manifest"]){
      assert.deepEqual(before[key],historical[key]);
      assert.equal(before[key][0],after[key][0]);
    }
    assert.equal(total(before),checked[i].production.total);
    if(!i)assert.deepEqual(after,one(record.promoted,client,depth));
    const reduction=(100*(1-total(after)/total(before))).toFixed(1);
    return {client,before:total(before),after:total(after),reduction};
  }));
  return {groups,local:total(record.localRoot)};
}

export function render(record) {
  const {groups,local}=compare(record);
  const ink="#132C39",muted="#465F6E",chat="#007668",claude="#AB481F",prior="#879DAA",ref="#495997";
  const svg=[`<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="814" viewBox="0 0 1120 814" role="img" aria-labelledby="title desc">
<title id="title">Cake Shop build command lookup — MCP payload tokens</title>
<desc id="desc">With depth omitted, the old default took ${groups[0][0].before} tokens. ChatGPT now takes ${groups[0][0].after} and Claude ${groups[0][1].after}. For explicit depth one the corresponding totals are ${groups[1][0].before}, ${groups[1][0].after} and ${groups[1][1].after}. The local root reference took ${local}. Provider usage is unknown.</desc>
<rect width="1120" height="814" rx="18" fill="#FAFCFD"/>
<g font-family="Arial, Helvetica, sans-serif" fill="${ink}">`];
  const label=(x,y,s,size=20,c=ink,w=400,anchor="start")=>
    svg.push(`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}">${s}</text>`);
  const rule=y=>svg.push(`<path d="M42 ${y}H1078" stroke="#CCD9DE"/>`);
  const row=(y,name,n,c,delta)=>{
    label(44,y+7,name,21,ink,600);
    svg.push(`<rect x="292" y="${y-11}" width="${(n*548/9000).toFixed(2)}" height="22" rx="4" fill="${c}"/>`);
    label(940,y+7,fmt(n),23,ink,700,"end");
    if(delta)label(1076,y+7,"−"+delta+"%",21,c,700,"end");
  };
  label(42,45,"EPROVIDER    /    MCP MEASUREMENTS",17,chat,700);
  label(1076,45,"19 DEC 2026",17,muted,600,"end");
  label(42,98,"Finding the Cake Shop build command",42,ink,700);
  label(44,136,"MCP payload tokens per lookup    ·    Directory listing + package.json    ·    Same 94 files",21,muted);
  rule(160);
  for(const [i,g] of groups.entries()){
    const y=i?461:204;
    label(42,y,i?"Root only in both runs":"Default listing",27,ink,700);
    label(44,y+33,i?"Both requests specified depth 1.":"Depth omitted. The default changed from recursive to root only.",19,muted);
    label(940,y+33,"TOKENS",15,muted,700,"end");
    label(1076,y+33,"CHANGE",15,muted,700,"end");
    row(y+81,"Before · both clients",g[0].before,prior);
    row(y+129,"After · ChatGPT",g[0].after,chat,g[0].reduction);
    row(y+177,"After · Claude",g[1].after,claude,g[1].reduction);
    if(i)row(y+225,"Local filesystem MCP",local,ref);
    rule(y+(i?260:215));
  }
  label(44,759,"Each percentage compares EProvider with its previous result. The local server is a separate reference.",19,muted);
  label(44,789,"Counts cover serialized arguments and results with o200k_base. Provider billing data was unavailable.",19,muted);
  return svg.join("\n")+"\n</g>\n</svg>\n";
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) process.stdout.write(render(data));
