// Synthetic one-line TypeScript edit tasks. Local llama.cpp only.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

export const edits = [
  ["maxRetries", 2, 4], ["cardGap", 12, 16], ["pageSize", 20, 25], ["maxGuests", 5, 8],
  ["sessionMinutes", 30, 60], ["uploadLimit", 10, 15], ["animationMs", 240, 180], ["itemsPerRow", 3, 6]
].map(([name, oldValue, value], id) => {
  const length = [1,8,16,24,32,48,64,80][id];
  const position = [1,3,16,1,17,33,64,21][id];
  const line = n => "export const " + name + " = " + n + ";";
  const full = Array.from({length},(_,i) => i+1 === position ? line(oldValue) :
    "export const setting" + (i+1) + " = " + (100+i) + ";").join("\n");
  return {id, name, value, full, targeted:line(oldValue), expected:line(value)};
});

export function editBody(item, source) {
  return {model:"ace-local",temperature:0,stream:false,max_tokens:32,seed:42,
    messages:[{role:"user",content: "Edit this TypeScript file. Set " + item.name + " to " + item.value +
      ". Reply with only the updated export const line including the semicolon. No explanations or markdown.\n" + source +
      "\nReturn just the changed line for " + item.name + "."}]};
}

export async function runEdits(fixtures=edits) {
  const rows=[];
  for (const round of [1,2]) for (const item of edits) {
    const methods = (item.id+round)%2 ? ["full","targeted"] : ["targeted","full"];
    for (const [i,method] of methods.entries()) {
      const data=fixtures[item.id][method];
      assert.equal(data,item[method]);
      const body=JSON.stringify(editBody(item,data));
      const start=performance.now();
      const reply=await fetch("http://127.0.0.1:18277/v1/chat/completions",{
        method:"POST",redirect:"error",headers:{"Content-Type":"application/json"},body,
        signal:AbortSignal.timeout(120000)
      });
      assert.ok(reply.ok);
      const {usage,choices}=await reply.json();
      const ms=Math.round(performance.now()-start);
      const correct=choices[0].message.content.trim()===item.expected;
      rows.push({round,id:item.id,method,order:i+1,bytes:Buffer.byteLength(body),ms,
        input:usage.prompt_tokens,output:usage.completion_tokens,total:usage.total_tokens,correct});
    }
  }
  return rows;
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log(JSON.stringify(await runEdits(),null,2));
}
