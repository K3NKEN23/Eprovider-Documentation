// Run from the public repo with Node 24 and a separate, trusted dependency directory.
// Only the two listing strategies and package.json are read. Print counters only.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFileSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { createInterface } from "node:readline";

const [, , deps, directory] = process.argv;
assert.ok(deps && directory && Number(process.versions.node.split(".")[0]) >= 24,
  "Usage with Node 24+: node measure-filesystem.mjs <dependency directory> <fixture directory>");
const modules = realpathSync(join(deps, "node_modules"));
const root = realpathSync(directory);
const require = createRequire(join(modules, "..", "package.json"));
const server = join(modules, "@modelcontextprotocol/server-filesystem");
const version = path => JSON.parse(readFileSync(join(path, "package.json"), "utf8")).version;
assert.equal(version(server), "2.5.0");
assert.equal(version(join(modules, "tiktoken")), "1.0.22");
const encoding = require("tiktoken").get_encoding("o200k_base");
const child = spawn(process.execPath, [join(server, "dist/index.js"), "--read-only", root], {
  cwd: root, stdio: ["pipe", "pipe", "ignore"], windowsHide: true,
  env: process.platform === "win32" ? { SystemRoot: process.env.SystemRoot } : {}
});
const lines = createInterface({input: child.stdout})[Symbol.asyncIterator]();
const timer = setTimeout(() => child.kill(), 45000);
let serial = 0;
function send(message) {
  child.stdin.write(JSON.stringify({jsonrpc: "2.0", ...message}) + "\n");
}
async function rpc(method, params) {
  const id = ++serial;
  send({id, method, params});
  while (true) {
    const row = await lines.next();
    assert.ok(!row.done, "Reference process stopped before replying");
    const msg = JSON.parse(row.value);
    if (msg.id !== id) continue;
    assert.ok(msg.result && !msg.result.isError, "Unsuccessful reference call: " + method);
    return msg.result;
  }
}
const tokens = value => encoding.encode_ordinary(JSON.stringify(value)).length;
async function call(name, path) {
  const args = {path};
  const result = await rpc("tools/call", {name, arguments: args});
  assert.equal(result.content[0].type, "text");
  return {text: result.content[0].text, counts: [tokens(args),tokens(result)]};
}
try {
  const info = await rpc("initialize", {
    protocolVersion: "2025-11-25", capabilities: {},
    clientInfo: {name: "read-only-lookup", version: "1.0.0"}
  });
  assert.equal(info.protocolVersion,"2025-11-25");
  send({method: "notifications/initialized"});
  const rows = [];
  for (const listing of ["directory_tree", "list_directory"]) {
    const tree = await call(listing, ".");
    const found = listing === "directory_tree"
      ? JSON.parse(tree.text).some(e => e.name === "package.json" && e.type === "file")
      : tree.text.split(/\r?\n/).includes("[FILE] package.json");
    assert.ok(found, "Missing root manifest");
    const file = await call("read_text_file", "package.json");
    const command = JSON.parse(file.text).scripts.build;
    assert.ok(typeof command === "string" && command.length > 0);
    rows.push({listing, tree: tree.counts, manifest: file.counts, matched: command === "vite build"});
  }
  console.log(JSON.stringify(rows));
} finally {
  child.stdin.end();
  if (child.exitCode === null && child.signalCode === null) await once(child, "exit");
  clearTimeout(timer);
  encoding.free();
}
