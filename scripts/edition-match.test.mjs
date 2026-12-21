import test from "node:test";
import assert from "node:assert/strict";
import { matchesOldSeoulEdition } from "../src/lib/edition-match.ts";

const seoulDay = { region: "seoul", theme: "heritage", pace: "balanced", time: "full-day" };

test("a full-day preference never overrides the destination", () => {
  for (const region of ["jeju", "busan", "incheon", "gyeonggi", "gangwon", "jeolla", "gyeongsang"]) {
    assert.equal(matchesOldSeoulEdition({ ...seoulDay, region }), false);
  }
});

test("short visits do not receive a full-day paid recommendation", () => {
  assert.equal(matchesOldSeoulEdition(seoulDay), true);
  assert.equal(matchesOldSeoulEdition({ ...seoulDay, time: "short" }), false);
});

test("Seoul alone is insufficient: theme and pace must fit", () => {
  assert.equal(matchesOldSeoulEdition({ ...seoulDay, theme: "romance" }), false);
  assert.equal(matchesOldSeoulEdition({ ...seoulDay, pace: "slow", time: "open" }), false);
  assert.equal(matchesOldSeoulEdition({ ...seoulDay, pace: "slow", time: "full-day" }), true);
});
