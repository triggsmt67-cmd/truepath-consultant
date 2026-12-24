import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import vm from "node:vm";

const context = { exports: {} };
const source = readFileSync("src/lib/review-comparison.ts", "utf8");
vm.runInNewContext(
  ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  }).outputText,
  context,
);
const { summarize, recent, median } = context.exports;
const time = Date.parse("2026-12-23T12:00:00Z");
const item = (days, review_text) => ({
  timestamp: new Date(time - days * 86400000).toISOString(),
  review_text,
});
test("latest sample marks incomplete periods, including an old inactive listing", () => {
  const row = { sample: summarize([item(29), item(2), item(30)], 400, "plumbing", time) };
  assert.equal(recent(row, 30), "2");
  assert.equal(recent(row, 90), "3+");
  assert.equal(recent({ sample: summarize([item(387)], 400, "plumbing", time) }, 365), "0");
  assert.equal(recent({ sample: null, total: null }, 30), "—");
  assert.equal(recent({ sample: null, total: 0 }, 30), "0");
});
test("only written reviews count toward whole-word service mentions", () => {
  const sample = summarize(
    [
      {
        timestamp: "2026-12-22 12:00:00 +00:00",
        review_text: "Water heater. Water heater. Arrived on time!",
        owner_answer: "Thanks",
      },
      item(3, "Heater repair and rainwater"),
      item(5, null),
    ],
    3,
    "water heater",
    time,
  );
  assert.equal(sample.days[0], 1);
  assert.equal(sample.mentions, 1);
  assert.equal(sample.written, 2);
  assert.equal(sample.size, 3);
  assert.equal(sample.replies, 1);
  assert.equal(sample.topics[1], 1);
  assert.equal(recent({ sample }, 90), "3");
});
test("missing counts do not dilute the peer median", () => {
  assert.equal(median([null, 41, 0].map((total) => ({ total }))), 20.5);
  assert.equal(median([]), null);
  assert.equal(median([20, 194, 39].map((total) => ({ total }))), 39);
});
test("related terms across trades stay specific to the work", () => {
  for (const [query, yes, no] of [
    ["Brake repair", "New rotors and pads", "A break in the trip"],
    ["Brakes", "Replaced a caliper", "Fixed the car"],
    ["AC repair", "A/C stopped cooling", "Heater repair"],
    ["Furnace service", "We had no heat", "New water heater"],
    ["Water heater repair", "Our hot water tank leaked", "Heater repair and rainwater"],
    ["Drain cleaning", "Snaked our sink", "Installed a sink"],
    ["Electrical panel upgrade", "Replaced the breaker box", "Replaced an outlet"],
    ["Roof repair", "Replaced shingles", "Fixed a leak"],
    ["Oil change", "Changed my oil", "Oil leak"],
    ["Garage door repair", "New torsion springs", "Fixed a door"],
    ["Fence installation", "Installed two fences", "Repaired the fence"],
    ["Brake fluid flush", "Flushed brake fluid", "New brakes"],
  ]) {
    assert.equal(summarize([item(2, yes)], 1, query, time).mentions, 1, query);
    assert.equal(summarize([item(2, no)], 1, query, time).mentions, 0, query);
  }
});
test("count reviews once, ignore owner text and keep the newest valid matching date", () => {
  const sample = summarize(
    [
      item(12, "Brakes, brakes and rotors."),
      item(30, "Brake service"),
      { ...item(1, "Helpful"), owner_answer: "Brake service" },
      { timestamp: "unknown", review_text: "brake line leak" },
    ],
    4,
    "Brake repair",
    time,
  );
  assert.equal(sample.mentions, 3);
  assert.equal(sample.latestMention, item(12).timestamp);
  assert.equal(sample.matches.join("|"), "brakes|rotors|brake service|brake line");
});
test("service area wording and roofing repair stay specific", () => {
  assert.equal(summarize([item(4, "new hot water system")], 1, "water heater repair", time).mentions, 1);
  const roof = summarize(
    [
      "Wonderful Roofing did a new roof",
      "Metal roof replacement",
      "They patched our roof",
      "Leaky roof",
      "Wonderful work on our siding",
    ].map((t) => item(2, t)),
    5,
    "Roof repair",
    time,
  );
  assert.equal(roof.mentions, 2);
});
