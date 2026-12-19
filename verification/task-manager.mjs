// Run only in a disposable Task Manager project. No console credentials.
import {randomUUID} from "node:crypto";
import {pathToFileURL} from "node:url";

export async function exercise({id,schema,publicKey,slug,request}) {
  const check=(ok,step)=>{ if(!ok) throw Error("Failed check at "+step); };
  check(/^[a-f0-9-]{36}$/.test(id) && /^[a-zA-Z0-9_]+$/.test(schema) &&
    /^[a-z0-9-]+$/.test(slug) && typeof publicKey==="string" && !!publicKey,"project settings");
  const auth="/projects/"+id+"/auth/";
  const key={apikey:publicKey};
  const bearer=s=>({Authorization:"Bearer "+s.access_token});
  const post=(path,data,headers=key,status=[200])=>request("POST",path,headers,data,status);
  const get=(path,headers,status=[200])=>request("GET",path,headers,undefined,status);
  const credentials=()=>({email:"tutorial-"+randomUUID()+"@example.test",password:"Demo!8"+randomUUID()});
  const credentialsA=credentials();
  const initial=await post(auth+"signup",credentialsA);
  const a=await post(auth+"login",credentialsA);
  const b=await post(auth+"signup",credentials());
  const me=await get(auth+"user",bearer(a));
  check(me.id===initial.user.id && me.id!==b.user.id,"two identities");
  await get(auth+"user",key,[401]);
  const headers=(session,write=false)=>({...key,...bearer(session),
    ...(write?{"Content-Profile":schema,Prefer:"return=representation"}:{"Accept-Profile":schema})});
  const table="/rest/tasks";
  const task={id:randomUUID(),user_id:me.id,title:"Publish the homepage",status:"Backlog"};
  const row=table+"?id=eq."+task.id;
  const created=await post(table,task,headers(a,true),[201]);
  check(created.length===1 && created[0].id===task.id,"insert");
  const list=await get(row,headers(a));
  check(list.length===1 && list[0].title===task.title,"owner read");
  const other=await get(row,headers(b));
  check(Array.isArray(other) && !other.length,"second account cannot read");
  const patch=(s,data)=>request("PATCH",row,headers(s,true),data,[200]);
  const denied=await patch(b,{title:"Another account"});
  check(Array.isArray(denied) && !denied.length,"second account cannot change");
  const updated=await patch(a,{status:"Done"});
  check(updated.length===1 && updated[0].status==="Done" && updated[0].title===task.title,"owner update");
  const summary=await post("/functions/v1/"+slug+"/task-summary",{rows:updated},{...key,...bearer(a)});
  check(summary.ok===true && summary.service==="task-summary" && /1 completed\./.test(summary.summary),"summary");
  await request("DELETE",row,headers(a,true),undefined,[200,204]);
  check((await get(row,headers(a))).length===0,"delete");
  const fresh=await post(auth+"refresh",{refresh_token:a.refresh_token});
  check(fresh.user.id===me.id && fresh.refresh_token!==a.refresh_token,"refresh");
  await post(auth+"refresh",{refresh_token:a.refresh_token},key,[401]);
  for(const s of [fresh,b,initial]) await post(auth+"logout",{refresh_token:s.refresh_token});
  await post(auth+"refresh",{refresh_token:fresh.refresh_token},key,[401]);
  return "Passed account, Bearer, CRUD, two-user isolation, summary, refresh and logout checks.";
}

if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  if(process.argv[2]!=="--disposable-project") throw Error("This creates two app users. Use --disposable-project only in a new test project.");
  const env=process.env;
  const origin="https://supa.eprovider.site";
  const request=async(method,path,headers,body,status)=>{
    const res=await fetch(origin+path,{method,redirect:"error",signal:AbortSignal.timeout(30000),
      headers:{...headers,...(body?{"Content-Type":"application/json"}:{})},body:JSON.stringify(body)});
    if(!status.includes(res.status)) throw Error(method+" "+path.split("?")[0].split("/").at(-1)+" returned HTTP "+res.status);
    return res.status===204 ? null : res.json().catch(()=>null);
  };
  console.log(await exercise({id:env.VITE_EPROVIDER_PROJECT_ID,schema:env.VITE_EPROVIDER_SCHEMA,
    publicKey:env.VITE_EPROVIDER_ANON_KEY,slug:env.EPROVIDER_PROJECT_SLUG,request}));
}
