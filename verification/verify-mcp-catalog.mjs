import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const MCP = "https://supa.eprovider.site/mcp";
const META = "eprovider.site/catalog";
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
const REQUEST_TIMEOUT_MS = 10_000;
const snapshotURL = new URL("../tools.json", import.meta.url);
const order = (a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0);

function canonical(value) {
  if (Array.isArray(value)) return "[" + value.map(canonical).join(",") + "]";
  if (value !== null && typeof value === "object") {
    return (
      "{" +
      Object.keys(value)
        .sort()
        .map((key) => JSON.stringify(key) + ":" + canonical(value[key]))
        .join(",") +
      "}"
    );
  }
  return JSON.stringify(value);
}

export const catalogRevision = (descriptors) =>
  "sha256:" + createHash("sha256").update(canonical([...descriptors].sort(order))).digest("hex");

function index(tools, annotation) {
  if (!Array.isArray(tools)) throw new Error("Expected a tool list.");
  const values = new Map();
  for (const tool of tools) {
    if (typeof tool?.name !== "string" || !/^[a-zA-Z0-9_-]+$/.test(tool.name) || values.has(tool.name)) {
      throw new Error("Invalid or duplicate public tool name.");
    }
    const hint = annotation(tool);
    if (hint !== undefined && typeof hint !== "boolean") {
      throw new Error("Invalid read-only annotation.");
    }
    values.set(tool.name, hint);
  }
  return values;
}

async function readBoundedJson(response) {
  const lenHeader = response.headers?.get?.("content-length");
  if (lenHeader && Number(lenHeader) > MAX_RESPONSE_BYTES) {
    await response.body?.cancel?.().catch(() => {});
    throw new Error("Public endpoint response exceeded size limit.");
  }

  let raw;
  if (response.body && typeof response.body.getReader === "function") {
    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    const chunks = [];
    let totalBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
        totalBytes += bytes.byteLength;
        if (totalBytes > MAX_RESPONSE_BYTES) {
          await reader.cancel().catch(() => {});
          throw new Error("Public endpoint response exceeded size limit.");
        }
        chunks.push(decoder.decode(bytes, { stream: true }));
      }
      chunks.push(decoder.decode());
      raw = chunks.join("");
    } catch (err) {
      if (err instanceof Error && err.message.includes("size limit")) throw err;
      throw new Error("Public endpoint returned unreadable JSON.");
    }
  } else {
    raw = await response.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_RESPONSE_BYTES) {
      throw new Error("Public endpoint response exceeded size limit.");
    }
  }

  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("Public endpoint returned unreadable JSON.");
  }
}

export async function verifyCatalog(snapshot, request = fetch) {
  const expected = index(snapshot.tools, (t) => t.readOnlyHint);
  if (
    snapshot.scope !== "anonymous_discovery_only" ||
    snapshot.tool_count !== expected.size ||
    !/^sha256:[a-f0-9]{64}$/.test(snapshot.revision)
  ) {
    throw new Error("Snapshot metadata is invalid.");
  }

  const headers = { accept: "application/json" };
  async function getJson(url, options) {
    const response = await request(url, {
      ...options,
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error("Public endpoint returned HTTP " + response.status + ".");
    return readBoundedJson(response);
  }

  const current = await getJson(MCP + "/catalog", { method: "GET", headers });
  const listing = await getJson(MCP, {
    method: "POST",
    headers: { ...headers, "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  });

  if (listing.jsonrpc !== "2.0" || listing.id !== 1 || listing.error || listing.result?.nextCursor != null) {
    throw new Error("Expected a complete anonymous JSON-RPC tools/list result.");
  }

  const actual = index(listing.result?.tools, (t) => t.annotations?.readOnlyHint);
  const liveRevision = catalogRevision(listing.result.tools);
  const listMeta = listing.result._meta?.[META];
  if (
    current.revision !== liveRevision ||
    current.toolCount !== actual.size ||
    listMeta?.revision !== liveRevision ||
    listMeta?.toolCount !== actual.size
  ) {
    throw new Error("Live list and catalog metadata disagree (a rollout may be in progress). Run the check again later.");
  }

  const added = [...actual.keys()].filter((name) => !expected.has(name)).sort();
  const removed = [...expected.keys()].filter((name) => !actual.has(name)).sort();
  const hintsChanged = [...expected.keys()]
    .filter((name) => actual.has(name) && actual.get(name) !== expected.get(name))
    .sort();
  const revisionChanged = snapshot.revision !== liveRevision;

  return {
    matches: !revisionChanged && !added.length && !removed.length && !hintsChanged.length,
    snapshotCount: expected.size,
    liveCount: actual.size,
    snapshotRevision: snapshot.revision,
    liveRevision,
    added,
    removed,
    hintsChanged,
    revisionChanged,
  };
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    const snapshot = JSON.parse(await readFile(snapshotURL, "utf8"));
    const report = await verifyCatalog(snapshot);
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = report.matches ? 0 : 1;
  } catch (err) {
    console.error("Catalog verification failed:", err instanceof Error ? err.message : "Unknown error");
    process.exitCode = 2;
  }
}
