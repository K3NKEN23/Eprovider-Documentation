import { releaseCopy, releaseDigest, verifiedReleases } from "./mcp-public.mjs";
import assert from "node:assert/strict";
import { readFile, writeFile, lstat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const site = "https://app.eprovider.site";
const api = "https://supa.eprovider.site";
const root = new URL("../",import.meta.url);
const snapshot = "verification/public-release.json";
const files = ["README.md","CHANGELOG.md","CONNECT_AI.md","CAPABILITIES.md","llms.txt","MCP_TOOLS.md","verification/README.md"];
const groups = {commerce:"Storefronts",fullstack:"Full-stack apps",pages:"Pages",designer:"Portfolios",marketing:"Design and marketing"};
const text = async (file) => {
  const url = new URL(file,root);
  assert((await lstat(url)).isFile(), "Expected regular documentation file");
  return (await readFile(url,"utf8")).replaceAll("\r\n","\n");
};
const json = async file => JSON.parse(await text(file));
const count = n => Number.isSafeInteger(n) && n>0 && n<=10000;
const title = s => {
  assert(typeof s === "string" && s.trim() === s && /^[\p{L}\p{M}\p{N} ,.!?()&'’“”:+/–—-]{1,180}$/u.test(s)
    && !/(?:https?:|www\.|\/\/|[a-z0-9]{32}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9-]{20,})/i.test(s), "Review unsupported public label");
  return s;
};
const iso = d => {
  assert(typeof d==="string" && /^\d{4}-\d{2}-\d{2}T/.test(d) && Date.parse(d) <= Date.now()+60000, "Invalid publication time");
  return new Date(d).toISOString();
};
export function normalize(data, feed, mcp, previous=[]) {
  const release = data.mcpReleases;
  assert(release?.version===1 && typeof release.docsRevision==="string" && /^sha256:[a-f0-9]{64}$/.test(release.docsRevision),"Missing published release");
  const entries = verifiedReleases(release.entries, previous);
  const digest = releaseDigest(entries);
  assert.equal(release.digest,digest,"Hosted and GitHub renderers disagree");
  const mcpReleases={version:1,docsRevision:release.docsRevision,digest,entries};
  assert(data.schema===1 && Array.isArray(feed.items));
  const {free,pro,team} = data.projects;
  assert([free,pro,team,mcp.toolCount].every(count) && typeof mcp.revision==="string" && /^sha256:[a-f0-9]{64}$/.test(mcp.revision));
  assert(typeof data.video==="string" && /^\/guides\/connect-v[1-9]\d*\/walkthrough\.mp4$/.test(data.video));
  const ids = new Set();
  const demos = data.demos.map(({id,name,category})=>{
    assert(typeof id==="string" && id.length<90 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) && !ids.has(id));
    assert(typeof category==="string" && Object.hasOwn(groups,category));
    ids.add(id);
    return {id,name:title(name),category};
  });
  assert(ids.has("commerce-outfield") && ids.has("task-manager") && demos.length<=2000);
  let last=-1;
  const chapters = data.chapters.map(({title:label,start})=>{
    assert(Number.isFinite(start) && start>=0 && start>last);
    last=start;
    return {title:title(label),start};
  });
  assert(chapters[0].start===0 && chapters.at(-1).title==="Project permissions & verification");
  assert(Number.isFinite(data.duration) && data.duration>last && data.duration<86400);
  const updates = feed.items.slice(0,3).map(item=>{
    assert(item.unpublished_at==null && (item.status===undefined || item.status==="published") && !item.draft);
    assert(item.published!==false && item.is_published!==false && item.visibility!=="private");
    return {title:title(item.title),published_at:iso(item.published_at)};
  });
  return {schema:1,projects:{free,pro,team}, demos, video:data.video, duration:data.duration,chapters,
    updates, mcp:{toolCount:mcp.toolCount,revision:mcp.revision},mcpReleases};
}
const clock = n => Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0");
export function replaceSection(input,key,value) {
  const a="<!-- sync:"+key+" -->", b="<!-- /sync:"+key+" -->";
  assert(input.split(a).length===2 && input.split(b).length===2 && input.indexOf(a)<input.indexOf(b),"Missing or duplicated "+key);
  return input.slice(0,input.indexOf(a)+a.length)+"\n"+value+"\n"+input.slice(input.indexOf(b));
}
export function render(original,data,reviewed) {
  const out = {...original};
  function put(file,key,body) { out[file]=replaceSection(out[file],key,body); }
  const {free,pro,team}=data.projects;
  const copy=releaseCopy(data.mcpReleases.entries);
  const latest=data.mcpReleases.entries.at(-1);
  put("README.md","mcp-latest",latest.date+" · "+latest.summary);
  put("MCP_TOOLS.md","mcp-reference",copy.reference);
  put("CONNECT_AI.md","mcp-guide",copy.guide);
  put("CHANGELOG.md","mcp-changes",copy.changes);
  put("verification/README.md","mcp-evidence",copy.verification);
  const video=site+data.video;
  const directory=site+"/eproviderdocu/resources/templates";
  const total=data.demos.length;
  const setup="[Watch the "+clock(data.duration)+" walkthrough]("+video+") · [Open the interactive player and transcript]("+site+"/connect-ai)";
  const recent = data.updates.map(u=>"- "+u.published_at.slice(0,10)+" · ["+u.title+"]("+site+"/updates)").join("\n");
  const report = "**"+data.mcp.toolCount+" advertised tools** in the [live catalog]("+api+"/mcp/catalog) · **"+total+" [template demos]("+directory+")**";
  const warning = data.mcp.revision===reviewed.revision ? "" : "\n\nThe server revision has changed since the [reviewed tool snapshot](./MCP_TOOLS.md). Check your current connection before relying on individual tools.";
  put("README.md","overview",report+warning);
  put("README.md","watch",setup);
  put("README.md","gallery",["## All "+total+" live demos",
    "Try the examples with sample data. [Create from Template]("+site+"/projects?view=templates) gives you a separate workspace. [Verification scope](./EVIDENCE.md#template-verification)",
    ...Object.entries(groups).flatMap(([id,heading])=>{
      const items=data.demos.filter(x=>x.category===id).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);
      return items.length ? ["<details>\n<summary>"+heading+" ("+items.length+")</summary>\n\n"+
        items.map(t=>"- ["+t.name+"]("+site+"/template-demos/"+t.id+"/)").join("\n")+"\n\n</details>"] : [];
    })].join("\n\n"));
  put("CAPABILITIES.md","limits","| Project defaults | Free | Pro | Team |\n| --- | --- | --- | --- |\n| Projects | "+free+" | "+pro+" | "+team+" |\n\n[Compare public plans](https://eprovider.site/PagePricing) · [Check limits]("+site+"/eproviderdocu/reference/limits). Confirm availability in your account.");
  put("CONNECT_AI.md","chapters",setup+"\n\nChoose your assistant, then watch **Project permissions & verification** at "+clock(data.chapters.at(-1).start)+". The player has "+data.chapters.length+" chapters and English captions.\n\n"+
    data.chapters.map(c=>"- ["+clock(c.start)+" · "+c.title+"]("+video+"#t="+c.start+")").join("\n"));
  put("CHANGELOG.md","updates",recent || "No announcements are currently published.");
  put("llms.txt","live",["- [Browse "+total+" demos]("+directory+")","- [Video guide with "+data.chapters.length+" chapters]("+video+")",
    "- [Project limits]("+site+"/eproviderdocu/reference/limits) — Free "+free+", Pro "+pro+", Team "+team,
    "- [Current catalog with "+data.mcp.toolCount+" advertised tools]("+api+"/mcp/catalog)","- [Check tool access on an existing connection]("+site+"/eproviderdocu/reference/mcp-tools) — "+latest.summary,
    "- [MCP test results]("+site+"/eproviderdocu/reference/verification)",
    "- [Published announcements]("+site+"/updates)"].join("\n"));
  return out;
}

async function get(url) {
  for (let i=0; i<3; i++) {
    try {
      const response = await fetch(url,{redirect:"error",credentials:"omit",signal:AbortSignal.timeout(18000),headers:{"cache-control":"no-cache"}});
      assert(response.ok && response.headers.get("content-type")?.includes("application/json"),"Expected public JSON");
      const body = await response.text();
      assert(body.length<500000);
      return JSON.parse(body);
    } catch {
      if (i===2) throw Error("Public source unavailable: "+url);
      await new Promise(done=>setTimeout(done,1500*(i+1)));
    }
  }
}
export async function fromPublished(previous) {
  const [siteData,feed,mcp,manifest] = await Promise.all([
    get(site+"/eproviderdocu/public.json"),get(api+"/platform-updates"),
    get(api+"/mcp/catalog"),get(site+"/eproviderdocu/release.json")
  ]);
  assert(manifest.docs_revision && manifest.docs_revision===mcp.release?.docs_revision &&
    manifest.docs_revision===siteData.mcpReleases?.docsRevision &&
    manifest.release_version && manifest.release_version===mcp.release?.release_version,
    "Wait until website and MCP releases agree");
  return normalize(siteData,feed,mcp,previous);
}

export async function sync(mode) {
  assert(["--check","--sync","--check-live"].includes(mode));
  const stored = await json(snapshot);
  const data = mode==="--check" ? normalize(stored,{items:stored.updates},stored.mcp)
    : await fromPublished(stored.mcpReleases.entries);
  const previous = Object.fromEntries(await Promise.all(files.map(async f=>[f,await text(f)])));
  const reviewed = await json("tools.json");
  if (data.mcp.revision!==reviewed.revision) console.log("::warning::New MCP revision. Review the dated tool reference separately.");
  const next = render(previous,data,reviewed);
  next[snapshot]=JSON.stringify(data,null,2)+"\n";
  previous[snapshot]=await text(snapshot);
  for (const [file,value] of Object.entries(next)) {
    if(previous[file]===value) continue;
    if (mode!=="--sync") throw Error("Out of sync: "+file);
    await writeFile(new URL(file,root),value);
    console.log("Updated "+file);
  }
  console.log(data.demos.length+" demos, "+data.chapters.length+" chapters, "+data.updates.length+" public announcements, "+data.mcp.toolCount+" tools");
}
if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) await sync(process.argv[2]);
