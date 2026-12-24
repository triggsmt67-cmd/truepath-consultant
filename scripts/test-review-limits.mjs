import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as crypto from "node:crypto";
import ts from "typescript";
import vm from "node:vm";

function harness(preview = true, scenario = "", storage = null) {
  const env = preview
    ? { NODE_ENV: "development", REVIEW_PREVIEW_TOKEN: "offline" }
    : {
        VERCEL: "1",
        REVIEW_LIVE: "true",
        DATAFORSEO_LOGIN: "offline",
        DATAFORSEO_PASSWORD: "offline",
        UPSTASH_REDIS_REST_URL: "offline",
        UPSTASH_REDIS_REST_TOKEN: "offline",
      };
  if (storage) Object.assign(env, storage.env);
  const requests = [];
  const fetch = async (url, options) => {
    if (storage && url === storage.env.UPSTASH_REDIS_REST_URL) return storage.run(JSON.parse(options.body));
    requests.push(url);
    if (url === "offline") throw Error("Storage offline");
    assert.ok(url.startsWith(storage ? "https://api.dataforseo.com/" : "http://127.0.0.1:41837/"));
    if (scenario === "empty" || scenario === "credits")
      return Response.json({
        status_code: 20000,
        tasks: [{ status_code: scenario === "empty" ? 40102 : 40200 }],
      });
    if (scenario === "timeout" && url.endsWith("task_post")) throw Error("timeout");
    if (url.includes("task_get/")) {
      const own = url.endsWith("/0");
      return Response.json({
        status_code: 20000,
        tasks: [
          {
            status_code: own || storage ? 20000 : scenario === "pending" ? 40602 : 40102,
            result: [{ cid: own ? "1" : "2", items: [{ review_text: "brakes" }] }],
          },
        ],
      });
    }
    const tasks = JSON.parse(options.body).map((_, i) =>
      url.includes("/maps/")
        ? {
            status_code: 20000,
            result: [
              {
                items: ["1", "2", "3", "4"].map((cid) => ({
                  cid,
                  title: "Test " + cid,
                  place_id: cid === "1" ? "ChIJexample12345" : null,
                  type: "maps_search",
                })),
              },
            ],
          }
        : { id: String(i), status_code: 20100 },
    );
    return Response.json({ status_code: 20000, tasks });
  };
  function load(file) {
    const context = {
      exports: {},
      process: { env },
      Date: storage?.clock ?? Date,
      fetch,
      AbortSignal,
      Response,
      URL,
      Buffer,
      require: (name) => {
        if (name === "node:crypto") return crypto;
        if (name === "@/lib/review-comparison")
          return { serviceWords: (s) => s.split(" "), summarize: (items) => ({ size: items.length }) };
        if (name === "./provider") return provider;
        throw Error(name);
      },
    };
    vm.runInNewContext(
      ts.transpileModule(readFileSync("src/app/api/review-comparison/" + file + ".ts", "utf8"), {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
      }).outputText,
      context,
    );
    return context.exports;
  }
  const provider = load("provider");
  const { POST } = load("route");
  const post = (body) =>
    POST(
      new Request("http://localhost/api/review-comparison", {
        method: "POST",
        headers: { Origin: "http://localhost", "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    );
  return { post, requests, provider };
}

const search = { action: "search", name: "Local Auto", town: "Missoula", service: "Brake repair" };
test("1,000 concurrent lookups from one address allow only four searches", async () => {
  const { post, requests } = harness();
  const results = await Promise.all(
    Array.from({ length: 1000 }, (_, i) => post({ ...search, name: "Shop " + i, service: "Service " + i })),
  );
  assert.equal(results.filter((r) => r.status === 429).length, 996);
  assert.equal(results.filter((r) => r.ok).length, 4);
  assert.equal(requests.length, 8);
});
test("cached reports are reusable, two fresh reports per day even when varying peers", async () => {
  const { post, requests } = harness();
  const { token } = await (await post(search)).json();
  const start = (id) => post({ action: "start", token, ids: ["1", id] });
  const first = await (await start("2")).json();
  assert.ok(first.key);
  assert.ok((await start("3")).ok);
  assert.equal((await start("4")).status, 429);
  assert.equal((await (await start("2")).json()).key, first.key);
  assert.equal(requests.filter((url) => url.endsWith("task_post")).length, 2);
});
test("storage failure blocks paid calls and client IP overrides do not change the identifier", async () => {
  const { post, requests, provider } = harness(false);
  assert.equal((await post(search)).status, 503);
  assert.deepEqual(requests, ["offline"]);
  const key = (ip) =>
    provider.visitor(new Headers({ "x-vercel-forwarded-for": "192.0.2.1", "x-real-ip": ip }));
  assert.equal(key("192.0.2.2"), key("192.0.2.3"));
  assert.match(key("192.0.2.2"), /^[a-f0-9]{64}$/);
});
test("missing profiles and exhausted provider credits give a useful next step", async () => {
  for (const scenario of ["empty", "credits"]) {
    const { post, requests } = harness(true, scenario);
    const r = await post(search);
    assert.equal(r.status, 400);
    assert.match((await r.json()).error, scenario === "empty" ? /Google Maps/ : /example/);
    assert.equal(requests.length, 1);
  }
});
test("ambiguous timeout cannot resubmit the paid batch", async () => {
  const { post, requests } = harness(true, "timeout");
  const { token } = await (await post(search)).json();
  const body = { action: "start", token, ids: ["1", "2"] };
  assert.equal((await post(body)).status, 503);
  assert.equal((await post(body)).status, 400);
  assert.equal(requests.filter((x) => x.endsWith("task_post")).length, 1);
});
test("partial and pending reads keep available data and never resubmit", async () => {
  for (const scenario of ["partial", "pending"]) {
    const { post, requests } = harness(true, scenario);
    const { token } = await (await post(search)).json();
    const { key } = await (await post({ action: "start", token, ids: ["1", "2"] })).json();
    for (let i = 0; i < 2; i++) {
      const report = await (await post({ action: "read", key })).json();
      assert.equal(report.pending, scenario === "pending" ? 1 : 0);
      assert.equal(report.rows[0].sample.size, 1);
      assert.equal(report.rows[1].sample, null);
    }
    assert.equal(requests.filter((x) => x.endsWith("task_post")).length, 1);
    assert.equal(requests.filter((x) => x.includes("task_get/")).length, 2);
  }
});
test("link searches use one cached Maps task, filter missing IDs and stop at five", async () => {
  const { post, requests } = harness();
  const q = { action: "link", name: "Shop", town: "Missoula" };
  for (let i = 0; i < 5; i++) {
    const r = await post(q);
    assert.equal(r.status, 200);
    const { matches } = await r.json();
    assert.equal(matches.length, 1);
    assert.equal(matches[0].placeId, "ChIJexample12345");
  }
  assert.equal((await post(q)).status, 429);
  assert.equal(requests.length, 1);
  assert.ok(requests[0].includes("/maps/"));
});

// Opt in with TEST_REVIEW_REDIS=1 node --env-file=.env.local --test scripts/test-review-limits.mjs.
// Exercise real Redis across independent workers. Provider calls stay simulated.
test(
  "shared Upstash limits, cache and completion counter",
  {
    skip: process.env.TEST_REVIEW_REDIS !== "1",
  },
  async () => {
    const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
    assert.ok(/^https:\/\/[a-z0-9-]+\.upstash\.io$/.test(url) && token);
    const scope = "tp:test:" + crypto.randomUUID() + ":";
    const keys = new Set();
    const send = async (cmd) => {
      const res = await fetch(url, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(6000),
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify(cmd),
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.error, undefined);
      return data;
    };
    const key = (name) => {
      const isolated = scope + name;
      keys.add(isolated);
      return isolated;
    };
    // Keep both workers in the same UTC minute, including on slow connections.
    const now = Date.now();
    const storage = {
      clock: class extends Date {
        constructor(...args) {
          super(...(args.length ? args : [now]));
        }
        static now() {
          return now;
        }
      },
      env: { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token },
      async run(cmd) {
        assert.ok(["GET", "SET", "EVAL"].includes(cmd[0]));
        const first = cmd[0] === "EVAL" ? 3 : 1;
        const count = first === 3 ? Number(cmd[2]) : 1;
        for (let i = first; i < first + count; i++) {
          assert.ok(cmd[i].startsWith("tp:reviews:v1:"));
          cmd[i] = key(cmd[i].slice("tp:reviews:v1:".length));
        }
        return Response.json(await send(cmd));
      },
    };
    const a = harness(false, "", storage),
      b = harness(false, "", storage);
    const today = new Date(now).toISOString().slice(0, 10);
    const total = key("completed:" + today);
    const seed = (name, value) => send(["SET", key(name), value, "EX", 120]);
    try {
      const result = await a.post(search);
      assert.equal(result.status, 200);
      const { token: lookup } = await result.json();
      const start = { action: "start", token: lookup, ids: ["1", "2"] };
      const { key: report } = await (await b.post(start)).json();
      assert.ok(report);
      assert.equal((await send(["GET", total])).result, null);
      const read = { action: "read", key: report };
      const completed = await (await a.post(read)).json();
      assert.equal(completed.pending, 0);
      assert.equal((await (await b.post(start)).json()).key, report);
      assert.deepEqual(await (await b.post(read)).json(), completed);
      assert.equal((await send(["GET", total])).result, "1");
      assert.ok((await send(["TTL", total])).result > 7775900);
      assert.equal([...a.requests, ...b.requests].filter((x) => x.endsWith("task_post")).length, 1);
      assert.equal((await a.post({ ...start, ids: ["1", "3"] })).status, 200);
      assert.equal((await b.post({ ...start, ids: ["1", "4"] })).status, 429);
      for (const worker of [b, a, b]) assert.equal((await worker.post(search)).status, 200);
      assert.equal((await a.post(search)).status, 429);
      const link = { ...search, action: "link" };
      for (const worker of [a, b, a, b, a]) assert.equal((await worker.post(link)).status, 200);
      assert.equal((await b.post(link)).status, 429);
      assert.equal([...a.requests, ...b.requests].filter((x) => x.includes("/maps/")).length, 3);
      for (const [bucket, cap] of [
        [today, 250000],
        [today.slice(0, 7), 5000000],
      ]) {
        await seed(bucket, cap);
        await assert.rejects(
          b.provider.search({ ...search, name: "Uncached Shop " + cap }, "new"),
          b.provider.Limited,
        );
        await seed(bucket, 0);
      }
      const minute = "requests:" + Math.floor(now / 60000);
      for (const [name, value] of [
        [minute + ":burst", 29],
        [minute, 239],
      ]) {
        await seed(name, value);
        const id = value === 29 ? "burst" : "site";
        const pair = await Promise.allSettled([
          a.provider.throttle(id, false),
          b.provider.throttle(id, false),
        ]);
        assert.equal(pair.filter((x) => x.status === "fulfilled").length, 1);
        assert.match(pair.find((x) => x.status === "rejected").reason.message, /Too many requests/);
      }
    } finally {
      if (keys.size) assert.ok((await send(["DEL", ...keys])).result > 0);
    }
  },
);
