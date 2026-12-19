import test from 'node:test';
import assert from 'node:assert/strict';
import { benchmark, revision, liveAnonymous, syntheticPatchBenchmark } from './benchmark-mcp-payload.mjs';
const descriptors = ['workspace__read_file','workspace__update_file','workspace__search','list_tables','other'].map(name=>({name,description:`Synthetic ${name}`,inputSchema:{type:'object'}}));
const ctx = {scope:'synthetic_fixture'};
test('measures exact UTF-8 bytes and known subset',()=>{
  const b=benchmark(descriptors,ctx); const sub=descriptors.slice(0,2);
  assert.equal(b.full.utf8_bytes,Buffer.byteLength(JSON.stringify(descriptors)));
  assert.equal(b.workflows[0].utf8_bytes,Buffer.byteLength(JSON.stringify(sub)));
  assert.equal(b.workflows[0].tool_count,2);
  assert.equal(b.workflows[1].tool_count,3);
});
test('missing tool is not reported as a completed subset',()=>{
  const b=benchmark(descriptors.filter(t=>t.name!=='workspace__update_file'),ctx);
  assert.equal(b.workflows[0].status,'incomplete'); assert.equal(b.workflows[0].utf8_bytes,undefined);
});
test('normalizes client prefixes but rejects duplicate identities',()=>{
  const wrapped=descriptors.map(t=>({...t,name:'mcp__eprovider__'+t.name}));
  assert.equal(benchmark(wrapped,ctx).workflows[0].status,'measured');
  assert.throws(()=>benchmark([...descriptors,wrapped[0]],ctx),/duplicate/);
});
test('requires scope and valid nonempty descriptor arrays',()=>{
  assert.throws(()=>benchmark(descriptors),/scope/); assert.throws(()=>benchmark([],ctx),/nonempty/);
  assert.throws(()=>benchmark([{name:'x'}],ctx),/descriptions/);
});
test('revision independent of list ordering',()=>{assert.equal(revision(descriptors),revision([...descriptors].reverse()));});
test('synthetic patch reconstructs same output and smaller args',()=>{
  const p=syntheticPatchBenchmark(); assert.equal(p.output_equal,true); assert.ok(p.proposed_patch_argument_bytes<p.full_write_argument_bytes); assert.equal(p.line_count,2000);
});
const mock=(bad=false)=>async (url,options)=>{
  assert.equal(options.redirect,'error'); assert.equal(options.credentials,'omit'); assert.equal(options.headers.authorization,undefined);
  const rev=revision(descriptors); const meta={revision:rev,toolCount:descriptors.length};
  if(url.endsWith('/catalog'))return new Response(JSON.stringify(bad?{...meta,toolCount:99}:meta));
  assert.equal(JSON.parse(options.body).method,'tools/list');
  return new Response(JSON.stringify({jsonrpc:'2.0',id:1,result:{tools:descriptors,_meta:{'eprovider.site/catalog':meta}}}));
};
test('anonymous path verifies matching metadata and calls discovery only',async()=>{
  const b=await liveAnonymous(mock()); assert.equal(b.catalog_revision,revision(descriptors)); assert.equal(b.scope,'anonymous_live_wire');
});
test('anonymous path rejects inconsistent metadata',async()=>{await assert.rejects(()=>liveAnonymous(mock(true)),/inconsistent/);});
