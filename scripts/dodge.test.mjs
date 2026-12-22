import { test } from "node:test";
import assert from "node:assert/strict";
import { dodge } from "../src/lib/charts/dodge.ts";

const tag = (y, x = 0) => ({ x, width: 80, y });
const apart = (positions, gap) => [...positions].sort((a, b) => a - b).every((y, i, sorted) => i === 0 || y - sorted[i - 1] >= gap - 1e-9);

test("dodge keeps tags that are already apart", () => {
  assert.deepEqual(dodge([tag(10), tag(60)], 16, [0, 100]), [10, 60]);
});

test("dodge moves two close tags apart by the same distance", () => {
  assert.deepEqual(dodge([tag(40), tag(42)], 16, [0, 100]), [33, 49]);
});

test("dodge returns positions in the order the tags came in", () => {
  assert.deepEqual(dodge([tag(42), tag(40)], 16, [0, 100]), [49, 33]);
});

test("dodge keeps the order of the tags", () => {
  const positions = dodge([tag(50), tag(51), tag(52)], 16, [0, 100]);
  assert.ok(positions[0] < positions[1] && positions[1] < positions[2]);
  assert.ok(apart(positions, 16));
});

test("dodge moves a stack up when it would pass the bottom", () => {
  assert.deepEqual(dodge([tag(90), tag(92), tag(94)], 16, [0, 100]), [68, 84, 100]);
});

test("dodge moves a stack down when it would pass the top", () => {
  assert.deepEqual(dodge([tag(2), tag(4)], 16, [0, 100]), [0, 16]);
});

test("dodge leaves tags in different columns alone", () => {
  assert.deepEqual(dodge([tag(40, 0), tag(42, 200)], 16, [0, 100]), [40, 42]);
});

test("dodge clamps a tag into the plot", () => {
  assert.deepEqual(dodge([tag(-20), tag(140)], 16, [0, 100]), [0, 100]);
});
