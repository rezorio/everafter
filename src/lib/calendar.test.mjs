import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, addMonths, monthCells } from "./calendar.ts";

test("moving by days and months crosses ends correctly", () => {
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2027-03-01", -1), "2027-02-28");
  assert.equal(addMonths("2027-01-31", 1), "2027-02-28");
  assert.equal(addMonths("2028-01-31", 1), "2028-02-29"); // leap year
  assert.equal(addMonths("2027-01-15", -1), "2026-12-15");
});

test("a month starts under its weekday and holds every day", () => {
  const cells = monthCells("2027-05-20"); // 1 May 2027 is a Saturday
  assert.equal(cells.length, 42);
  assert.equal(cells.indexOf("2027-05-01"), 6);
  assert.equal(cells.filter(Boolean).length, 31);
});
