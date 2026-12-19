// Deterministic SVG rendered from the recorded numeric measurements only.
import { readFileSync } from "node:fs";
import { cases, summarize } from "./compare-context.mjs";

import { edits, editBody } from "./compare-edits.mjs";

const report = JSON.parse(readFileSync(new URL("./context-2026-12-19.json",import.meta.url)));
const editing=process.argv.includes("--edits");
const rows=editing?report.editRows:report.rows;
const { full, targeted, saved, percent } = editing ?
  summarize(rows,edits,(item,key)=>editBody(item,item[key])) : summarize(rows);
const num = n => n.toLocaleString("en-US");
const ink="#142d39", dim="#4a6371", teal="#007762";
const svg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="620" viewBox="0 0 1000 620" role="img" aria-labelledby="title desc">',
  '<title id="title">' + (editing?'Model tokens for TypeScript edits':'Model tokens for a single-value lookup') + '</title>',
  '<desc id="desc">Full file reads used '+num(full.total)+' tokens. Targeted reads used '+num(targeted.total)+'. Eight synthetic fixtures were each tested twice with a local model. Each workflow had two passes. Hosted usage was not measured.</desc>',
  '<rect width="1000" height="620" fill="#f5f8fa" rx="18"/>',
  '<g font-family="Arial, Helvetica, sans-serif" fill="'+ink+'">'
];
function text(x,y,label,size=19,color=ink,weight=400,anchor="start") {
  svg.push('<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'" text-anchor="'+anchor+'">'+label+'</text>');
}
function rect(x,y,w,h,color) {
  svg.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'" rx="3"/>');
}
text(42,44,"EPROVIDER  /  LOCAL INFERENCE",16,teal,700);
text(956,44,"19 DEC 2026",16,dim,700,"end");
text(40,92,editing?"What does a one-line edit cost in tokens?":"How much context does one lookup need?",38,ink,700);
text(42,126,"Qwen2.5 0.5B  ·  8 synthetic files  ·  2 passes  ·  input + output tokens",20,dim);
const max = Math.max(full.total,targeted.total);
for(const [i,group] of [full,targeted].entries()){
  const y=160+i*55, color=i?teal:ink;
  text(42,y+24,i?"ACE targeted":"MCP full file",22,color,700);
  rect(220,y,520*group.total/max,32,color);
  text(828,y+24,num(group.total),23,color,700,"end");
  text(958,y+23,group.correct+"/"+group.requests+" exact",17,dim,400,"end");
}
text(42,300,num(saved)+" fewer tokens ("+percent+"%)",30,teal,700);
text(956,298,"Local runtime counts only",18,dim,400,"end");
rect(42,325,916,1,"#cbd9dc");
text(42,361,editing?"Tokens per edit attempt by file length":"Tokens per lookup by file length",22,ink,700);
const values=cases.map(({id})=>["full","targeted"].map(method=>
  rows.filter(r=>r.id===id && r.method===method).reduce((sum,r)=>sum+r.total,0)/2));
const peak=Math.max(...values.flat());
for(const [i,pair] of values.entries()){
  const x=99+i*114;
  for(const [j,count] of pair.entries()){
    const h=Math.round(111*count/peak), left=x-38+40*j, color=j?teal:ink;
    rect(left,518-h,36,h,color);
    text(left+18,509-h,num(count),15,color,700,"middle");
  }
  text(x,546,cases[i].lines+(i?" lines":" line"),17,dim,400,"middle");
}
rect(42,518,916,1,"#b7c7cb");
text(42,592,editing?"Same total correct, different edits passed. Counts include failed attempts. No hosted billing data.":"The one-line case tied. Hosted usage, costs and coding quality were outside this test.",18,dim);
svg.push("</g></svg>");
console.log(svg.join("\n"));
