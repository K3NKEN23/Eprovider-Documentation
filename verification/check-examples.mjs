// Anonymous discovery only. Never invoke an example or pass project credentials.
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"

const res = await fetch("https://supa.eprovider.site/mcp", {
  method:"POST", redirect:"error", signal:AbortSignal.timeout(20000),
  headers:{"Content-Type":"application/json", Accept:"application/json, text/event-stream"},
  body:JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/list",params:{}})
})
assert.equal(res.status,200)
const {result} = await res.json()
assert(!result.nextCursor,"Catalog paginated. Handle the next page before accepting this check.")
const schemas = new Map(result.tools.map(t=>[t.name,t.inputSchema]))
assert.equal(schemas.size,result.tools.length)

function validate(call) {
  assert.deepEqual(Object.keys(call).sort(),["id","jsonrpc","method","params"])
  assert.equal(call.jsonrpc,"2.0")
  assert(Number.isInteger(call.id))
  assert.equal(call.method,"tools/call")
  assert.deepEqual(Object.keys(call.params).sort(),["arguments","name"])
  const {name,arguments:args}=call.params
  const schema=schemas.get(name)
  assert(schema && schema.type==="object","Unknown tool "+name)
  assert(args && Object.getPrototypeOf(args)===Object.prototype)
  // This deliberately covers a small subset. Fail closed if any used schema changes.
  for(const k of Object.keys(schema)) assert(["type","description","properties","required","additionalProperties"].includes(k),name+" unsupported "+k)
  for(const k of schema.required??[]) assert(Object.hasOwn(args,k),name+" missing "+k)
  for(const [k,v] of Object.entries(args)){
    assert(Object.hasOwn(schema.properties,k),name+" unknown "+k)
    const p=schema.properties[k]
    for(const keyword of Object.keys(p)) assert(["type","enum","description","pattern","default","maxLength","minLength","minimum","maximum"].includes(keyword),name+" unsupported "+keyword)
    assert(p.type==="integer"?Number.isInteger(v):["string","boolean"].includes(p.type)&&typeof v===p.type,name+" invalid "+k)
    if(p.enum) assert(p.enum.includes(v))
    if(p.pattern) assert(new RegExp(p.pattern,"u").test(v))
    if(typeof v==="string") assert([...v].length >= (p.minLength??0) && [...v].length <= (p.maxLength??Infinity))
    if(typeof v==="number") assert(v >= (p.minimum??-Infinity) && v <= (p.maximum??Infinity))
  }
  if(name==="documentation_read" && args.tool_name) assert(schemas.has(args.tool_name))
}
const extract=(blocks)=>blocks.map(b=>JSON.parse(b)).filter(c=>c.method==="tools/call")
const text=readFileSync(new URL("../MCP_EXAMPLES.md",import.meta.url),"utf8").replaceAll("\r\n","\n")
const calls=extract([...text.matchAll(/```json\n([\s\S]*?)\n```/g)].map(m=>m[1]))
assert.equal(calls.length,(text.match(/"tools\/call"/g)??[]).length)
calls.forEach(validate)
const names=new Set(calls.map(c=>c.params.name))
for (const name of ["workspace__get_tree","workspace__read_file","update_function","deploy_function","rollback_function","documentation_read","skills_read"]) assert(names.has(name),name)
for (const [name,args] of [["workspace.get_tree",{}],["update_function",{slug:"hello-guide",required_role:"anon"}],
  ["deploy_function",{name:"hello-guide"}],["rollback_function",{slug:"hello-guide",bundle_path:"old"}],
  ["rollback_function",{slug:"hello-guide",version:"1"}],["rollback_function",{slug:"hello-guide",version:0}]]){
  assert.throws(()=>validate({jsonrpc:"2.0",id:1,method:"tools/call",params:{name,arguments:args}}))
}
const local=process.argv.indexOf("--html")
const actual=[]
for (const slug of ["ai/mcp-guide","reference/mcp-tools"]) {
  let html
  if(local>0) html=readFileSync(process.argv[local+1]+"/"+slug+".html","utf8")
  else {
    const r=await fetch("https://app.eprovider.site/eproviderdocu/"+slug,{redirect:"error",signal:AbortSignal.timeout(20000)})
    assert.equal(r.status,200)
    html=await r.text()
  }
  assert(html.includes("data-prerendered-docs"))
  const blocks=[...html.matchAll(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)]
    .map(m=>m[1].replaceAll("&quot;",'"').replaceAll("&#x27;","'").replaceAll("&lt;","<").replaceAll("&gt;",">").replaceAll("&amp;","&"))
    .filter(b=>b.includes("tools/call"))
  const found=extract(blocks)
  assert.equal(found.length,blocks.length)
  assert(found.length>0)
  found.forEach(validate)
  actual.push(...found)
}
assert.deepEqual(actual,calls,"Rendered examples drifted from MCP_EXAMPLES.md")
console.log(calls.length+" examples matched "+schemas.size+" advertised schemas and both rendered guides. Six invalid cases rejected. No tools called.")
