import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalize, render, replaceSection, sync } from "./sync-public.mjs";

const read = file => readFileSync(new URL("../"+file,import.meta.url),"utf8").replaceAll("\r\n","\n");
const data=JSON.parse(read("verification/public-release.json"));
const reviewed=JSON.parse(read("tools.json"));
const inputs=Object.fromEntries(["README.md","CHANGELOG.md","CONNECT_AI.md","CAPABILITIES.md","llms.txt","MCP_TOOLS.md","verification/README.md"].map(f=>[f,read(f)]));
const announcement={published_at:"2025-01-01T01:00:00Z",title:"A new project guide"};
const make=(d=data,items=data.updates,mcp=data.mcp)=>normalize(d,{items},mcp);

test("unavailable public sources leave all files untouched",async t=>{
  const paths=[...Object.keys(inputs),"verification/public-release.json"];
  const before=paths.map(read);
  t.mock.method(globalThis,"fetch",async()=>({ok:false}));
  await assert.rejects(sync("--sync"),/Public source unavailable/);
  assert.deepEqual(paths.map(read),before);
});

test("release data is projected, deterministic and matches every marked section",()=>{
  assert.deepEqual(make(),data);
  assert.deepEqual(render(inputs,data,reviewed),inputs);
  const fresh=make({...data,private:"ignore"},[{...announcement,body:"ignore",author:"ignore",summary:"ignore"}]);
  assert.equal(JSON.stringify(fresh).includes("ignore"),false);
  assert.equal(make(data,Array(4).fill(announcement)).updates.length,3);
});
test("removing a public post only refreshes the current feed",()=>{
  const posted=render(inputs,make(data,[announcement]),reviewed);
  const withdrawn=render(posted,make(data,[]),reviewed);
  assert(posted["CHANGELOG.md"].includes(announcement.title));
  assert(!withdrawn["CHANGELOG.md"].includes(announcement.title));
  assert.equal(withdrawn["CHANGELOG.md"].split("<!-- /sync:updates -->")[1],inputs["CHANGELOG.md"].split("<!-- /sync:updates -->")[1]);
});
test("limits, catalog, demos and timed links update without changing reviewed evidence",()=>{
  const fresh=structuredClone(data);
  fresh.projects.free=7;
  fresh.demos.push({id:"new-demo",name:"New demo",category:"pages"});
  fresh.mcp.toolCount=999;
  fresh.mcp.revision="sha256:"+"c".repeat(64);
  fresh.chapters[1].start=14;
  const next=render(inputs,make(fresh,fresh.updates,fresh.mcp),reviewed);
  assert(next["README.md"].includes("999 advertised tools"));
  assert(next["README.md"].includes("revision has changed"));
  assert(next["README.md"].includes("/new-demo/"));
  assert(next["CONNECT_AI.md"].includes("#t=14)"));
  assert(next["CAPABILITIES.md"].includes("| Projects | 7 |"));
  assert.deepEqual(render(next,make(),reviewed),inputs);
});
test("reject drafts, suspicious links, bad dates, repeated IDs and partial input",()=>{
  for(const item of [{unpublished_at:announcement.published_at},{status:"draft"},{draft:true},{title:"[unsafe](https://example.org)"},{title:"<html>"},{published_at:"invalid"}])
    assert.throws(()=>make(data,[{...announcement,...item}]));
  for(const error of [{demos:[]},{demos:[...data.demos,data.demos[0]]},{projects:{}},{video:"https://example.org/file"},{chapters:[]},{schema:2}])
    assert.throws(()=>make({...data,...error}));
  assert.throws(()=>make(data,null));
  assert.throws(()=>make(data,[],{}));
  assert.throws(()=>make(data,[],{...data.mcp,revision:[data.mcp.revision]}));
  assert.throws(()=>make({...data,video:[data.video]}));
  for(const hidden of [{is_published:false},{visibility:"private"},{published:false}])
    assert.throws(()=>make(data,[{...announcement,...hidden}]));
  assert.throws(()=>replaceSection("unmarked","updates",""));
  assert.throws(()=>replaceSection(inputs["CHANGELOG.md"].repeat(2),"updates",""));
});

import { releaseDigest, releaseCopy, verifiedReleases } from "./mcp-public.mjs";
import { fromPublished } from "./sync-public.mjs";
const records = data.mcpReleases.entries;
const released = {date:records.at(-1).date,title:"Review a later operation",summary:"An existing read returns a second check.",details:["Read the result on a permitted project."],evidence:"The isolated fixture confirmed the expected result."};
const publicData = (entries) => ({...data,mcpReleases:{...data.mcpReleases,entries,digest:releaseDigest(entries)}});
test("an additional public entry travels to both guides, results, history and discovery with no catalog change",async t=>{
  const fresh = publicData([...records,released]);
  const manifest={docs_revision:fresh.mcpReleases.docsRevision,release_version:"test-release"};
  const catalog={...data.mcp,release:{...manifest}};
  const sources={"/eproviderdocu/public.json":fresh,"/eproviderdocu/release.json":manifest,"/mcp/catalog":catalog,"/platform-updates":{items:data.updates}};
  t.mock.method(globalThis,"fetch",async (url,opts)=>{
    assert.equal(opts.credentials,"omit");assert.equal(opts.redirect,"error");
    return Response.json(sources[new URL(url).pathname]);
  });
  const next=await fromPublished(records);
  assert.deepEqual(next.mcp,data.mcp);
  const generated=render(inputs,next,reviewed);
  const hosted=releaseCopy(fresh.mcpReleases.entries);
  for(const [file,key] of Object.entries({"MCP_TOOLS.md":"reference","CONNECT_AI.md":"guide","CHANGELOG.md":"changes","verification/README.md":"verification"})){
    assert(generated[file].includes(hosted[key])&&generated[file].includes(key==="verification"?released.evidence:released.summary));
  }
  assert(generated["README.md"].includes(released.summary));
  assert(generated["llms.txt"].includes(released.summary));
  assert.deepEqual(render(generated,next,reviewed),generated);
  catalog.release.docs_revision="sha256:"+"a".repeat(64);
  await assert.rejects(fromPublished(records),/Wait until/);
});
test("reject missing evidence, history edits, raw data, invalid counts and injected formatting",()=>{
  for (const change of [{evidence:""},{evidence:"[link](https://example.org)"},{private:true},{title:"<!-- sync:updates -->"},{title:"token_1234"},{date:"2099-12-31"},{details:[]},{title:records[0].title},{summary:"<script>"}]) {
    assert.throws(()=>verifiedReleases([...records,{...released,...change}],records));
  }
  assert.throws(()=>verifiedReleases(records.slice(1),records));
  assert.throws(()=>make({...data,mcpReleases:undefined}));
  assert.throws(()=>make({...data,mcpReleases:{...data.mcpReleases,digest:"changed"}}));
  for(const change of [{direct:-1},{via:"workspace__write_file"},{trial:[1,2,3]},{production:[]},{raw:"do not publish"}]){
    const copy=structuredClone(records);
    Object.assign(copy.find(r=>r.comparison).comparison.clients[0],change);
    assert.throws(()=>verifiedReleases(copy));
  }
});
test("the dated OUTFIELD access check keeps native calls distinct from automatic deliveries",()=>{
  const record=records.find(r=>r.date==="2026-12-31"&&r.comparison)?.comparison;
  assert.equal(record.anonymous,165);
  assert.deepEqual(record.clients.map(c=>[c.via,c.deliveries,c.direct]),[["discover_tools",2,0],["documentation_read",1,0],["documentation_read",1,0]]);
  for(const c of record.clients) {
    assert.deepEqual(c.trial,[159,51,36]);
    assert.deepEqual(c.production,c.trial);
  }
});
