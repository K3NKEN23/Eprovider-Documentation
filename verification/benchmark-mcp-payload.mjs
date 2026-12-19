// MIT-compatible proposed public verification utility. No tool execution or credentials.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const MCP = 'https://supa.eprovider.site/mcp';
const META = 'eprovider.site/catalog';
const MAX_BYTES = 2 * 1024 * 1024;
const workflows = Object.freeze({
  edit_known: ['workspace__read_file', 'workspace__update_file'],
  edit_unknown: ['workspace__search', 'workspace__read_file', 'workspace__update_file'],
  inspect_database: ['list_tables', 'describe_table', 'select_rows'],
  debug_deploy: ['deployment_list', 'deployment_status', 'deployment_logs', 'deployment_explain'],
  migration_example: ['migration_preflight', 'migration_validate', 'migration_propose', 'migration_history', 'migration_apply'],
});
const canonical = v => Array.isArray(v) ? '[' + v.map(canonical).join(',') + ']' : v !== null && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}' : JSON.stringify(v);
export const revision = tools => 'sha256:' + createHash('sha256').update(canonical([...tools].sort((a,b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0))).digest('hex');
const normalizedName = n => n.replace(/^mcp__eprovider__/, '');
const bytes = x => Buffer.byteLength(JSON.stringify(x), 'utf8');
const pct = (a,b) => Number((100 * (1-b/a)).toFixed(2));
function validate(tools) {
  if (!Array.isArray(tools) || tools.length === 0) throw new Error('Expected nonempty descriptor array.');
  const seen = new Set();
  for (const t of tools) {
    if (!t || typeof t.name !== 'string' || !/^[A-Za-z0-9_-]+$/.test(t.name) || typeof t.description !== 'string' || seen.has(normalizedName(t.name))) throw new Error('Invalid or duplicate descriptor; names and descriptions required.');
    seen.add(normalizedName(t.name));
  }
}
export function benchmark(tools, { scope, catalog_revision = null } = {}) {
  if (!['anonymous_live_wire', 'local_authorized_export', 'synthetic_fixture'].includes(scope)) throw new Error('Explicit measurement scope required.');
  validate(tools);
  const full = bytes(tools);
  return {
    measured_at: new Date().toISOString(), scope, catalog_revision,
    measurement: 'UTF-8 bytes of JSON.stringify(descriptor array); not model tokens',
    full: { tool_count: tools.length, utf8_bytes: full },
    workflows: Object.entries(workflows).map(([id,names]) => {
      const selected = tools.filter(t => names.includes(normalizedName(t.name)));
      const missing = names.filter(n => !selected.some(t => normalizedName(t.name) === n));
      return missing.length ? { id, status: 'incomplete', missing } : { id, status: 'measured', tool_count: selected.length, utf8_bytes: bytes(selected), reduction_pct: pct(full,bytes(selected)) };
    }),
    limitations: ['Manually selected illustrative subsets; no discovery or execution tested.', 'No discovery overhead, token billing, caching, or task quality measured.', 'Wire descriptors and host-adapted descriptors are different measurement scopes; compare only matched scopes.'],
  };
}
export function syntheticPatchBenchmark() {
  // Deliberately artificial 2,000-line text file; a single unique line changes.
  const lines = Array.from({length: 2000}, (_,i) => `export const item${String(i+1).padStart(4,'0')} = "example-value-${String(i+1).padStart(4,'0')}";`);
  const before = lines.join('\n') + '\n';
  const oldText = lines[999];
  const newText = oldText.replace('example-value-', 'updated-value-');
  const after = before.replace(oldText, newText);
  const expected_checksum = createHash('sha256').update(before).digest('hex');
  const filePath = 'src/synthetic.ts';
  const full = {path:filePath, content:after, expected_checksum};
  const patch = {path:filePath, expected_checksum, edits:[{old_text:oldText, new_text:newText}]};
  const reconstruct = before.replace(patch.edits[0].old_text, patch.edits[0].new_text);
  if (reconstruct !== after || before.split(oldText).length !== 2) throw new Error('Synthetic fixture mismatch.');
  return {scope:'synthetic_fixture', line_count:lines.length, changed_lines:1, full_write_argument_bytes:bytes(full), proposed_patch_argument_bytes:bytes(patch), reduction_pct:pct(bytes(full),bytes(patch)), output_equal:true, limitations:'Synthetic payload comparison only; proposed patch tool is not implemented or executed.'};
}
async function boundedJson(response) {
  if (!response.ok) throw new Error(`Public endpoint HTTP ${response.status}`);
  if (Number(response.headers.get('content-length')) > MAX_BYTES) { await response.body?.cancel(); throw new Error('Response too large.'); }
  const reader = response.body?.getReader();
  if (!reader) throw new Error('No response stream.');
  let size = 0; const chunks=[];
  try {
    while (true) { const {done,value} = await reader.read(); if(done) break; size+=value.byteLength; if(size>MAX_BYTES){await reader.cancel();throw new Error('Response too large.');} chunks.push(value); }
  } finally { reader.releaseLock(); }
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks)));
}
export async function liveAnonymous(request=fetch) {
  const opts = {redirect:'error', credentials:'omit', signal:AbortSignal.timeout(10000), headers:{accept:'application/json'}};
  const meta = await boundedJson(await request(MCP+'/catalog',opts));
  const rpc = await boundedJson(await request(MCP,{...opts, method:'POST', headers:{...opts.headers,'content-type':'application/json'}, body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/list'})}));
  if (rpc.jsonrpc !== '2.0' || rpc.id!==1 || rpc.error || rpc.result?.nextCursor != null) throw new Error('Expected complete anonymous tools/list.');
  const tools = rpc.result?.tools;
  validate(tools);
  const rev=revision(tools); const listMeta=rpc.result._meta?.[META];
  if (meta.revision!==rev || meta.toolCount!==tools.length || listMeta?.revision!==rev || listMeta?.toolCount!==tools.length) throw new Error('Catalog changed or metadata inconsistent.');
  return benchmark(tools,{scope:'anonymous_live_wire',catalog_revision:rev});
}
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url) {
  try {
    let result;
    if(process.argv[2]==='--live' && process.argv.length===3) result=await liveAnonymous();
    else if(process.argv[2]==='--synthetic-patch' && process.argv.length===3) result=syntheticPatchBenchmark();
    else if(process.argv[2]==='--input' && process.argv.length===4) {
      const raw=await readFile(process.argv[3]); if(raw.length>MAX_BYTES) throw new Error('Input too large.');
      const data=JSON.parse(raw); result=benchmark(Array.isArray(data)?data:data.tools,{scope:'local_authorized_export'});
    } else throw new Error('Usage: --live | --synthetic-patch | --input <local-descriptors.json>');
    console.log(JSON.stringify(result,null,2));
  } catch(err) { console.error('Benchmark inconclusive:',err.message); process.exitCode=2; }
}
