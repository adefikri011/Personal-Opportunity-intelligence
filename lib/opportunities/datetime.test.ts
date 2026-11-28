import assert from "node:assert/strict";
import test from "node:test";

import { localDateTimeToDate } from "./datetime";

test("converts Jakarta local time to UTC", () => {
  const date = localDateTimeToDate("2027-01-02T10:04", "Asia/Jakarta");

  assert.equal(date?.toISOString(), "2027-01-02T03:04:00.000Z");
});

test("rejects nonexistent local times during daylight-saving transitions", () => {
  assert.equal(
    localDateTimeToDate("2026-03-08T02:30", "America/New_York"),
    null,
  );
});

test("rejects invalid dates and time zones", () => {
  assert.equal(localDateTimeToDate("2027-02-30T10:04", "Asia/Jakarta"), null);
  assert.equal(localDateTimeToDate("2027-01-02T10:04", "Not/AZone"), null);
});
