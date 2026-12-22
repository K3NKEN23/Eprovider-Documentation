import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalize, render, replaceSection, sync } from "./sync-public.mjs";

const read = file => readFileSync(new URL("../"+file,import.meta.url),"utf8").replaceAll("\r\n","\n");
const data=JSON.parse(read("verification/public-release.json"));
const reviewed=JSON.parse(read("tools.json"));
const inputs=Object.fromEntries(["README.md","CHANGELOG.md","CONNECT_AI.md","CAPABILITIES.md","llms.txt"].map(f=>[f,read(f)]));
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
