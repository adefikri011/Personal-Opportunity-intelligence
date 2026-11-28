import assert from "node:assert/strict";
import test from "node:test";

import { createOpportunitySchema } from "./validation";

const validOpportunity = {
  title: "Kompetisi Inovasi Nasional",
  organizer: "Kementerian Pendidikan",
  type: "competition",
  mode: "online",
  location: "",
  description: "",
  deadlineAt: "2027-06-01T10:00",
  isRolling: false,
  eventStart: "",
  eventEnd: "",
  timezone: "Asia/Jakarta",
  registrationUrl: "",
  sourceUrl: "https://example.org/program",
  funding: "",
  fundingMin: "",
  fundingMax: "",
  eligibility: "",
};

test("accepts a valid manual opportunity", () => {
  assert.equal(
    createOpportunitySchema.safeParse(validOpportunity).success,
    true,
  );
});

test("requires a location for onsite opportunities and a deadline unless rolling", () => {
  const missingLocation = createOpportunitySchema.safeParse({
    ...validOpportunity,
    mode: "onsite",
  });
  const missingDeadline = createOpportunitySchema.safeParse({
    ...validOpportunity,
    deadlineAt: "",
  });

  assert.equal(missingLocation.success, false);
  assert.equal(missingDeadline.success, false);
});

test("rejects malformed source URLs, dates, and funding ranges", () => {
  const result = createOpportunitySchema.safeParse({
    ...validOpportunity,
    sourceUrl: "javascript:alert(1)",
    eventStart: "2027-02-30",
    fundingMin: "200",
    fundingMax: "100",
  });

  assert.equal(result.success, false);
});
