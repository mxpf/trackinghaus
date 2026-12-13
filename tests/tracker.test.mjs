import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

const tracker = await readFile(new URL("../public/tracker.js", import.meta.url), "utf8");

function storage() {
  const data = new Map();
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}

function visit(localStorage, sessionStorage, pathname, privacy = {}) {
  const events = [];
  runInNewContext(tracker, {
    URL,
    document: { currentScript: { dataset: { site: "demo", endpoint: "/api/collect" } }, title: "Page" },
    window: { localStorage, sessionStorage, location: { pathname }, setTimeout: fn => fn() },
    navigator: { ...privacy, sendBeacon: (_, body) => { events.push(JSON.parse(body).returning); return true; } },
  });
  return events;
}

test("the second page is still new and the next session is returning", () => {
  const local = storage(), first = storage(), next = storage();
  assert.deepEqual(visit(local, first, "/"), [false]);
  assert.deepEqual(visit(local, first, "/essay"), [false]);
  assert.deepEqual(visit(local, first, "/essay"), []);
  assert.deepEqual(visit(local, next, "/"), [true]);
  assert.deepEqual(visit(local, next, "/essay"), [true]);
  assert.deepEqual(visit(local, first, "/about"), [false]);
});

test("privacy signals suppress reads and blocked storage never implies a return", () => {
  const local = storage(), session = storage();
  assert.deepEqual(visit(local, session, "/", { globalPrivacyControl: true }), []);
  assert.deepEqual(visit(local, session, "/", { doNotTrack: "1" }), []);
  assert.deepEqual(visit(local, storage(), "/"), [false]);
  const blocked = { getItem() { throw Error("blocked"); } };
  assert.deepEqual(visit(local, blocked, "/"), [false]);
  assert.deepEqual(visit(blocked, storage(), "/"), [false]);
});
