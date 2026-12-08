import assert from "node:assert/strict";
import { test } from "node:test";
import { stepFields, summarise, validate } from "./inquiry.ts";

const now = new Date("2026-12-08T20:00:00Z"); // already 9 December in Manila
const good = {
  type: "Wedding",
  date: "2027-03-14",
  venue: "Still looking",
  guests: 120,
  budget: "Not sure yet",
  vibes: ["Garden", "Classic"],
  name: "Ana",
  email: "ana@example.com",
  mobile: "0917 123 4567",
  contact: "Email",
};

test("a complete inquiry passes", () => {
  assert.deepEqual(validate(good, now), {});
  assert.equal(summarise(good), "A garden and classic wedding for ~120 guests on March 14, 2027.");
});

test("dates must be real and after today in Manila", () => {
  const date = (value) => validate({ ...good, date: value }, now).date;
  assert.equal(date("2026-12-09"), "Pick a future date");
  assert.equal(date("2020-01-01"), "Pick a future date");
  assert.equal(date("2026-12-10"), undefined);
  assert.equal(date("2027-02-30"), "Pick a date");
  assert.equal(date("next June"), "Pick a date");
  assert.equal(date("2099-01-01"), "Pick a date within five years");
});

test("junk from a client is rejected field by field", () => {
  assert.deepEqual(Object.keys(validate({}, now)).sort(), stepFields.flat().sort());
  const bad = (field, value) => assert.ok(validate({ ...good, [field]: value }, now)[field], `${field}: ${value}`);
  bad("guests", "120");
  bad("guests", 5);
  bad("guests", 120.5);
  bad("vibes", ["Garden"]);
  bad("vibes", ["Garden", "Garden"]);
  bad("vibes", ["Garden", "<script>"]);
  bad("vibes", "Garden,Classic");
  bad("name", "Ana\r\nBcc: someone@example.com");
  bad("email", "ana@");
  bad("mobile", "call me");
});
