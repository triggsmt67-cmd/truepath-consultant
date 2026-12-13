import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = ts.transpileModule(readFileSync('src/app/missoula/inquiry-math.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const scope = { exports: {} };
vm.runInNewContext(source, scope);
const { empty, nextCheck } = scope.exports;
const calculate = counts => ({ ...scope.exports.calculate(counts) });

test('two repair bookings can mean 100% or 25% for the same ten inquiries', () => {
  assert.deepEqual(calculate({ ...empty, booked: 2, other: 8 }), { total: 10, matched: 2, rate: 100 });
  assert.deepEqual(calculate({ ...empty, booked: 2, open: 4, declined: 2, other: 2 }), { total: 10, matched: 8, rate: 25 });
});

test('unknown and unrelated inquiries count toward ten but stay out of the rate', () => {
  assert.equal(calculate(empty).rate, null);
  assert.equal(calculate({ ...empty, unknown: 7, other: 3 }).rate, null);
  assert.equal(calculate({ ...empty, declined: 1, other: 9 }).rate, 0);
  assert.deepEqual(calculate({ ...empty, booked: 2, open: 1, other: 2, unknown: 5 }), { total: 10, matched: 3, rate: 67 });
});

test('each mix of ten leads to a relevant next check', () => {
  for (const [key, advice] of Object.entries({
    open: /estimate/, booked: /all ten/, other: /searching/, unknown: /calendar/, declined: /fell through/,
  })) assert.match(nextCheck({ ...empty, [key]: 10 }), advice);
  assert.match(nextCheck({ ...empty, booked: 2, other: 8 }), /every request/);
});
