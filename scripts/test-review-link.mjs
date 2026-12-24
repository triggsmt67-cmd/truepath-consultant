import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import vm from "node:vm";
const ctx = { exports: {}, URL };
vm.runInNewContext(
  ts.transpileModule(readFileSync("src/lib/review-link.ts", "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  }).outputText,
  ctx,
);
const { reviewURL, ratingGoal } = ctx.exports;
test("accept only supported direct Google review URLs and drop tracking parameters", () => {
  for (const url of [
    "https://g.page/r/abc123/review",
    "https://search.google.com/local/writereview?placeid=ChIJ4dAyu6XNXVMRieDBC_ILtBI",
    "https://www.google.com/maps/place//data=!4m3!3m2!1s0x123:0xabc!12e1",
  ])
    assert.equal(reviewURL(url), url);
  assert.equal(reviewURL("https://g.page/r/abc123/review?utm_source=test"), "https://g.page/r/abc123/review");
  for (const url of [
    "https://g.page.evil.example/r/abc123/review",
    "https://g.page@evil.example/r/abc123/review",
    "http://g.page/r/abc123/review",
    "https://www.google.com/url?q=abc",
    "https://maps.app.goo.gl/example",
    "javascript:alert(1)",
    "",
  ])
    assert.equal(reviewURL(url), "");
});
test("estimate the displayed goal using the full range of possible star sums", () => {
  assert.deepEqual([...ratingGoal(100, 4.3, 4.5)], [20, 37]);
  assert.deepEqual([...ratingGoal(1, 4, 4.5)], [1, 1]);
  assert.deepEqual([...ratingGoal(10, 4.9, 5)], [10, 10]);
  for (const v of [
    [1, 4.3, 4.5],
    [0, 4, 5],
    [30, 4.5, 4.5],
    [1, 4, 6],
  ])
    assert.equal(ratingGoal(...v), null);
});
