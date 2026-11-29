import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { catalogRevision, verifyCatalog } from "./verify-mcp-catalog.mjs";

const fixture = JSON.parse(
  await readFile(new URL("./fixtures/catalog-fixture.json", import.meta.url), "utf8"),
);

function makeSnapshot(descriptors = fixture.descriptors) {
  return {
    scope: "anonymous_discovery_only",
    revision: catalogRevision(descriptors),
    tool_count: descriptors.length,
    tools: descriptors.map((d) => ({
      name: d.name,
      readOnlyHint: d.annotations?.readOnlyHint,
    })),
  };
}

function mockFetch(
  descriptors,
  {
    metaRevision,
    metaCount,
    httpStatus = 200,
    malformed = false,
    oversized = false,
    oversizedStream = false,
    nextCursor = null,
  } = {},
) {
  const rev = metaRevision ?? catalogRevision(descriptors);
  const count = metaCount ?? descriptors.length;
  return async (url, options) => {
    assert.equal(options.redirect, "error");
    assert.equal(options.credentials, "omit");
    if (httpStatus !== 200) {
      return { ok: false, status: httpStatus, headers: new Headers(), text: async () => "" };
    }
    if (oversized) {
      return { ok: true, status: 200, headers: new Headers({ "content-length": String(3 * 1024 * 1024) }), text: async () => "{}" };
    }
    if (oversizedStream) {
      let emitted = 0;
      const chunk = new Uint8Array(512 * 1024).fill(0x20);
      const stream = new ReadableStream({
        pull(controller) {
          emitted += 1;
          controller.enqueue(chunk);
          if (emitted >= 6) controller.close();
        },
      });
      return { ok: true, status: 200, headers: new Headers(), body: stream };
    }
    if (malformed) {
      return { ok: true, status: 200, headers: new Headers(), text: async () => "{not-json" };
    }
    if (url.endsWith("/catalog")) {
      return {
        ok: true,
        status: 200,
        headers: new Headers(),
        text: async () => JSON.stringify({ revision: rev, toolCount: count }),
      };
    }
    return {
      ok: true,
      status: 200,
      headers: new Headers(),
      text: async () =>
        JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          result: {
            tools: descriptors,
            ...(nextCursor !== null ? { nextCursor } : {}),
            _meta: { "eprovider.site/catalog": { revision: rev, toolCount: count } },
          },
        }),
    };
  };
}

test("verifyCatalog passes when synthetic fixture matches snapshot", async () => {
  const snapshot = makeSnapshot();
  const report = await verifyCatalog(snapshot, mockFetch(fixture.descriptors));
  assert.equal(report.matches, true);
  assert.equal(report.snapshotCount, 2);
  assert.equal(report.liveCount, 2);
  assert.deepEqual(report.added, []);
  assert.deepEqual(report.removed, []);
  assert.deepEqual(report.hintsChanged, []);
});

test("verifyCatalog detects added, removed, and hint-changed tools", async () => {
  const snapshot = makeSnapshot();
  const updated = [
    { name: "example_list_items", annotations: { readOnlyHint: false } },
    { name: "example_new_tool", annotations: { readOnlyHint: true } },
  ];
  const report = await verifyCatalog(snapshot, mockFetch(updated));
  assert.equal(report.matches, false);
  assert.equal(report.revisionChanged, true);
  assert.deepEqual(report.added, ["example_new_tool"]);
  assert.deepEqual(report.removed, ["example_create_item"]);
  assert.deepEqual(report.hintsChanged, ["example_list_items"]);
});

test("verifyCatalog rejects HTTP errors, malformed JSON, oversized payloads, and mismatched metadata", async () => {
  const snapshot = makeSnapshot();
  await assert.rejects(() => verifyCatalog(snapshot, mockFetch(fixture.descriptors, { httpStatus: 503 })), /HTTP 503/);
  await assert.rejects(() => verifyCatalog(snapshot, mockFetch(fixture.descriptors, { malformed: true })), /unreadable JSON/);
  await assert.rejects(() => verifyCatalog(snapshot, mockFetch(fixture.descriptors, { oversized: true })), /size limit/);
  await assert.rejects(
    () => verifyCatalog(snapshot, mockFetch(fixture.descriptors, { metaCount: 99 })),
    /disagree/,
  );
  await assert.rejects(
    () => verifyCatalog(snapshot, mockFetch(fixture.descriptors, { oversizedStream: true })),
    /size limit/,
  );
  await assert.rejects(
    () => verifyCatalog(snapshot, mockFetch(fixture.descriptors, { nextCursor: "page-2" })),
    /complete anonymous JSON-RPC/,
  );
  await assert.rejects(
    () => verifyCatalog(snapshot, mockFetch(fixture.descriptors, { metaRevision: "sha256:" + "0".repeat(64) })),
    /disagree/,
  );
});

test("verifyCatalog enforces ordering independence and rejects duplicates and invalid annotations", async () => {
  const snapshot = makeSnapshot();
  const reversed = [...fixture.descriptors].reverse();
  const orderedReport = await verifyCatalog(snapshot, mockFetch(reversed));
  assert.equal(orderedReport.matches, true);

  const dupSnapshot = makeSnapshot([fixture.descriptors[0], fixture.descriptors[0]]);
  await assert.rejects(
    () => verifyCatalog(dupSnapshot, mockFetch(fixture.descriptors)),
    /duplicate public tool name/i,
  );

  const dupLive = [fixture.descriptors[0], fixture.descriptors[0]];
  await assert.rejects(
    () => verifyCatalog(snapshot, mockFetch(dupLive)),
    /duplicate public tool name/i,
  );

  const badAnnotation = [{ name: "example_list_items", annotations: { readOnlyHint: "yes" } }];
  await assert.rejects(
    () => verifyCatalog(snapshot, mockFetch(badAnnotation)),
    /Invalid read-only annotation/,
  );
});
