// Public counts only. Both clients must agree before sharing a single bar.
import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";

const add = (a,b) => a+b;
const fmt = n => n.toLocaleString("en-US");
export const data = JSON.parse(readFileSync(new URL("lookup-2026-12-19.json", import.meta.url)));
export function summarize(record) {
  assert.equal(record.providerTokens, null);
  assert.equal(record.cost, null);
  assert.equal(record.encoding, "o200k_base");
  assert.deepEqual(record.columns, ["arguments","result"]);
  assert.deepEqual(record.snapshot,{fileCount:94, pathsMatched:true, manifestMatched:true, stable:true});
  assert.equal(record.reference.identicalCounts,true);
  assert.equal(record.reference.rows.length,2);
  assert.equal(record.production.length,4);
  function extract(rows) {
    assert.equal(rows.length,1);
    const [row]=rows;
    assert.equal(row.matched,true);
    const parts=[row.tree,row.manifest].map(pair=>{
      assert.equal(pair.length,2);
      assert.ok(pair.every(n=>Number.isSafeInteger(n)&&n>0));
      return pair.reduce(add);
    });
    return {tree:parts[0],manifest:parts[1],total:parts.reduce(add)};
  }
  const groups = ["recursive","root"].map((listing,i)=>{
    const method = i ? "list_directory" : "directory_tree";
    const reference = extract(record.reference.rows.filter(r=>r.listing===method));
    const [production,second] = ["ChatGPT","Claude"].map(client=>
      extract(record.production.filter(r=>r.client===client&&r.listing===listing)));
    assert.deepEqual(production,second);
    return {reference,production};
  });
  const {dashboard,previous,controlled}=record.reconciliation;
  for (const key of ["events","arguments","results"]) {
    const observed = record.production.flatMap(r=>[r.tree,r.manifest]);
    const count = key==="events" ? observed.length : observed.map(v=>v[key==="arguments"?0:1]).reduce(add);
    assert.equal(count,controlled[key]);
    assert.equal(count,dashboard[key]-previous[key]);
  }
  return groups;
}

export function render(record) {
  const groups = summarize(record);
  const ink="#122F3C", muted="#4A6271", teal="#007664", blue="#B4CBEE";
  const start=278, width=626, max=10000;
  const svg=[
    '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="634" viewBox="0 0 1000 634" role="img" aria-labelledby="title desc">',
    '<title id="title">MCP payload tokens per build command lookup</title>',
    '<desc id="desc">'+groups.map(({reference,production},i)=>(i?'Root only':'Recursive')+': local filesystem '+fmt(reference.total)+', production EProvider '+fmt(production.total)+'.').join(' ')+' Local counts of tool arguments and results. Model usage unavailable.</desc>',
    '<rect width="1000" height="634" fill="#FAFCFE" rx="18"/>',
    '<g font-family="Arial, Helvetica, sans-serif">'
  ];
  const text=(x,y,label,size=18,weight=400,color=ink,anchor="start")=>
    svg.push(`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${color}">${label}</text>`);
  const box=(x,y,w,h,fill)=>svg.push(`<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" fill="${fill}"/>`);
  text(38,40,"EPROVIDER   /   MCP MEASUREMENTS",15,700,teal);
  text(960,40,"19 DEC 2026",15,700,muted,"end");
  text(38,90,"MCP payload tokens per lookup",36,700);
  text(38,124,"Find package.json at the project root and return its build command.",21,400,muted);
  box(38,149,18,18,teal);text(66,164,"Directory lookup",17,600);
  box(241,149,18,18,blue);text(269,164,"Manifest read",17,600);
  text(960,164,"Arguments + results",17,400,muted,"end");
  box(38,186,922,1,"#D0DDE6");
  for(let i=0;i<=max;i+=2000) {
    const x=start+i/max*width;
    for(const y of [240,405])box(x,y,1,99,"#D1DFE8");
    text(x,535,fmt(i),15,400,muted,"middle");
  }
  for(const [i,group] of groups.entries()) {
    const y=222+165*i;
    text(38,y,i?"Root directory only":"Recursive directory tree",21,700);
    for(const [j,key] of ["reference","production"].entries()){
      const v=group[key], row=y+25+48*j;
      assert.ok(v.total<=max);
      text(38,row+23,j?"EProvider":"Filesystem MCP",19,700);
      text(250,row+22,j?"LIVE":"LOCAL",13,700,muted,"end");
      box(start,row,v.tree/max*width,34,teal);
      box(start+v.tree/max*width,row,v.manifest/max*width,34,blue);
      text(start+v.total/max*width+12,row+24,fmt(v.total),21,700);
    }
  }
  box(38,555,922,1,"#D0DDE6");
  text(38,586,"ChatGPT and Claude had identical counts per strategy. The local reference used a script.",17,400,ink);
  text(38,611,"Measured with o200k_base. Provider billing and model usage were unavailable.",17,400,muted);
  return [...svg,'</g>','</svg>'].join("\n")+"\n";
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)process.stdout.write(render(data));
