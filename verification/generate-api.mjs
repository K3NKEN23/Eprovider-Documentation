// Node 22. Regenerate from the public route catalog plus the tested tutorial contracts.
import {readFileSync, writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const base = "https://supa.eprovider.site"
const root = new URL("../", import.meta.url)
const response = await fetch(base + "/platform/api-endpoints", {redirect:"error", signal:AbortSignal.timeout(20000)})
assert.equal(response.status, 200)
const routes = (await response.json()).endpoints.filter(e => e.audience === "generated_app")
const string = {type:"string"}
const uuid = {...string, format:"uuid"}
const object = (properties,required=Object.keys(properties)) => ({type:"object", properties, ...(required.length ? {required} : {})})
const account = object({id:uuid, email:{...string,format:"email"}})
const login = object({email:account.properties.email, password:{...string,format:"password"}})
const refresh = object({refresh_token:string})
const session = object({access_token:string, refresh_token:string, user:account})
const status = {type:"string", enum:["Backlog","In progress","Done"]}
const fields = {title:{...string,minLength:1,maxLength:180},status,details:{...string,maxLength:12000},
  priority:{type:"string",enum:["Low","Normal","High"]},due_date:{...string,format:"date",nullable:true}}
const task = object({id:uuid,user_id:uuid,...fields,created_at:{...string,format:"date-time"}},["id","user_id","title","status"])
const rows = {type:"array",items:task}
const spec = {
  openapi:"3.0.3",
  info:{title:"EProvider Task Manager",version:"1.0.0",
    description:"Requests and response fields used in the disposable Task Manager walkthrough. Row operations use the representation preference. Additional response fields may be present."},
  servers:[{url:base}],paths:{},
  components:{securitySchemes:{ProjectKey:{type:"apiKey",in:"header",name:"apikey"},TenantSession:{type:"http",scheme:"bearer"}}}
}
const param=(name,where,schema)=>({name,in:where,required:true,schema})
const json=schema=>({ "application/json":{schema} })
const key={ProjectKey:[]}, token={TenantSession:[]}, both={...key,...token}
const lines=[]
function add(method,template,summary,security,input,output,code=200) {
  const found=routes.filter(e=>e.method===method && e.template===template)
  assert.equal(found.length,1,"Route missing or duplicated: "+method+" "+template)
  const path=found[0].template.replace(":id","{id}").replace(":projectSlug","{projectSlug}")
    .replace(":table","tasks").replace(":fnSlug","task-summary")
  const parameters=[...path.matchAll(/\{(\w+)\}/g)].map(([,k])=>param(k,"path",k==="id"?uuid:string))
  let headers=[security.ProjectKey && "apikey",security.TenantSession && "Bearer"].filter(Boolean)
  if(path==="/rest/tasks"){
    const header=method==="GET"?"Accept-Profile":"Content-Profile"
    parameters.push(param(header,"header",string))
    headers.push(header)
    if(method!=="POST") parameters.push(param("id","query",{...string,pattern:"^eq\\.[0-9a-fA-F-]{36}$"}))
    if(method!=="GET"){
      parameters.push(param("Prefer","header",{...string,enum:["return=representation"]}))
      headers.push("Prefer")
    }
  }
  const responses={[code]:{description:summary,content:json(output)},default:{description:"Request failed. See the troubleshooting guide."}}
  if(method==="DELETE") responses[204]={description:"Deleted without a response body"}
  if(security.TenantSession) responses[401]={description:"Missing or invalid tenant access token"}
  const operation={summary,security:[security],parameters,responses}
  if(input) operation.requestBody={required:true,content:json(input)}
  const verbs=spec.paths[path]??={}
  assert(!verbs[method.toLowerCase()])
  verbs[method.toLowerCase()]=operation
  lines.push("| `"+method+" "+path+"` | "+headers.join(" + ")+" | "+summary+" |")
}
const auth="/projects/:id/auth/"
add("POST",auth+"signup","Create an app account",key,login,session)
add("POST",auth+"login","Start a session",key,login,session)
add("GET",auth+"user","Read the signed-in user",token,null,account)
add("POST",auth+"refresh","Rotate a refresh token",key,refresh,session)
add("POST",auth+"logout","Revoke the supplied refresh token",key,refresh,object({ok:{type:"boolean"}}))
const table="/rest/:table"
add("POST",table,"Create one task",both,object({id:uuid,user_id:uuid,...fields},["user_id","title"]),rows,201)
add("GET",table,"Read by task ID",both,null,rows)
add("PATCH",table,"Edit one matching task",both,{...object(fields,[]),minProperties:1},rows)
add("DELETE",table,"Delete one matching task",both,null,rows)
add("POST","/functions/v1/:projectSlug/:fnSlug","Summarize the supplied rows",both,object({rows:{...rows,maxItems:500}}),
  object({ok:{type:"boolean"},service:{type:"string",enum:["task-summary"]},summary:string}))
const doc=[
  "# Task Manager API", "",
  "Use this reference with the [Task Manager quickstart](https://app.eprovider.site/eproviderdocu/getting-started/quickstart). It covers ten operations used by that app. For console management and other services, see the project’s **API Docs**.", "",
  "[Download OpenAPI 3.0.3](https://raw.githubusercontent.com/K3NKEN23/Eprovider-Documentation/main/openapi.json) · [Generator](https://github.com/K3NKEN23/Eprovider-Documentation/blob/main/verification/generate-api.mjs)","","## Base URL","",
  "`"+base+"`","","Use the project UUID for `{id}` and the public slug for `{projectSlug}`. Send JSON bodies with `Content-Type: application/json`.","","## Headers","",
  "Use the project's public key in `apikey`. **Bearer** means `Authorization: Bearer <tenant-access-token>`. The headers below describe the tutorial requests. The Edge Function uses an authenticated role.","",
  "| Request | Headers used | Result |","| --- | --- | --- |",...lines,"",
  "## Accounts and sessions","",
  "Signup and login take `email` and `password`. The session includes `access_token`, `refresh_token` and `user`. GET current user takes only the app user’s Bearer token. Sending a key alone returns 401. Supply `refresh_token` in the JSON body for rotation and logout. A replaced refresh token cannot start a new session.","",
  "## Read and write tasks","",
  "Use the project schema for both profile headers. On writes set `Prefer: return=representation`. Supply the signed-in user's `user_id` and a `title` of 1–180 characters. Set `status` to `Backlog`, `In progress` or `Done`. Optional fields include `details`, `priority` and `due_date`.","",
  "Append `?id=eq.<task-uuid>` on GET, PATCH and DELETE to target the test record. An empty array can indicate a mismatched filter or a row policy. Check the row count and the owner. A delete can return 204 without a body.","",
  "## Edge Function","",
  "POST a JSON object with a `rows` array of up to 500 authorized task records. The returned `summary` counts overdue, open and completed work in those records. An empty array is valid. The report does not fetch the entire database.","",
  "## Scope and verification","",
  "The generator checks method and path against the [public endpoint catalog](https://supa.eprovider.site/platform/api-endpoints). Header, body and response definitions are maintained alongside the [two-account test](https://github.com/K3NKEN23/Eprovider-Documentation/blob/main/verification/task-manager.mjs). This is a scoped contract for the tutorial, not a complete platform specification. [Troubleshoot a failed request](https://app.eprovider.site/eproviderdocu/resources/troubleshooting).",""
].join("\n")
for(const [file,content] of [["openapi.json",JSON.stringify(spec,null,2)+"\n"],["API.md",doc]]){
  const dest=new URL(file,root)
  if(process.argv.includes("--check")) assert.equal(readFileSync(dest,"utf8").replaceAll("\r\n","\n"),content,file+" needs regeneration")
  else writeFileSync(dest,content)
}
console.log(lines.length+" tutorial operations matched the public endpoint catalog.")
