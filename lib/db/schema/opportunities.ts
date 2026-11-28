import {
  boolean,
  check,
  date,
  index,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

import {
  opportunityCreators,
  opportunityFundingTypes,
  opportunityModes,
  opportunityRecordStatuses,
  opportunityTypes,
  userOpportunityStatuses,
} from "@/lib/opportunities/constants";

import { user } from "./auth";

export {
  opportunityCreators,
  opportunityFundingTypes,
  opportunityFundingLabels,
  opportunityModes,
  opportunityModeLabels,
  opportunityRecordStatuses,
  opportunityStatusLabels,
  opportunityTypes,
  opportunityTypeLabels,
  userOpportunityStatuses,
} from "@/lib/opportunities/constants";

const createdAt = (name = "created_at") =>
  timestamp(name, { mode: "date", withTimezone: true }).notNull().defaultNow();

const updatedAt = (name = "updated_at") =>
  timestamp(name, { mode: "date", withTimezone: true }).notNull().defaultNow();

export const opportunityTypeEnum = pgEnum("opportunity_type", opportunityTypes);

export const opportunityModeEnum = pgEnum("opportunity_mode", opportunityModes);

export const opportunityFundingEnum = pgEnum(
  "opportunity_funding",
  opportunityFundingTypes,
);

export const opportunityRecordStatusEnum = pgEnum(
  "opportunity_record_status",
  opportunityRecordStatuses,
);

export const opportunityCreatorEnum = pgEnum(
  "opportunity_creator",
  opportunityCreators,
);

export const userOpportunityStatusEnum = pgEnum("user_opportunity_status", [
  ...userOpportunityStatuses,
]);

export const opportunity = pgTable(
  "opportunity",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    organizer: text("organizer").notNull(),
    type: opportunityTypeEnum("type").notNull(),
    description: text("description"),
    mode: opportunityModeEnum("mode").notNull(),
    location: text("location"),
    registrationUrl: text("registration_url"),
    deadlineAt: timestamp("deadline_at", {
      mode: "date",
      withTimezone: true,
    }),
    isRolling: boolean("is_rolling").notNull().default(false),
    eventStart: date("event_start", { mode: "string" }),
    eventEnd: date("event_end", { mode: "string" }),
    timezone: text("timezone").notNull().default("Asia/Jakarta"),
    funding: opportunityFundingEnum("funding"),
    fundingMin: numeric("funding_min", {
      precision: 14,
      scale: 0,
      mode: "number",
    }),
    fundingMax: numeric("funding_max", {
      precision: 14,
      scale: 0,
      mode: "number",
    }),
    currency: text("currency").notNull().default("IDR"),
    eligibility: text("eligibility"),
    recordStatus: opportunityRecordStatusEnum("record_status")
      .notNull()
      .default("published"),
    confidence: numeric("confidence", {
      precision: 3,
      scale: 2,
      mode: "number",
    }),
    createdBy: opportunityCreatorEnum("created_by").notNull().default("user"),
    createdByUserId: text("created_by_user_id").references(() => user.id, {
      onDelete: "cascade",
    }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    index("opportunity_deadline_idx").on(table.deadlineAt),
    index("opportunity_creator_user_idx").on(
      table.createdBy,
      table.createdByUserId,
    ),
    check(
      "opportunity_title_length_check",
      sql`char_length(${table.title}) BETWEEN 3 AND 120`,
    ),
    check(
      "opportunity_organizer_length_check",
      sql`char_length(${table.organizer}) BETWEEN 2 AND 100`,
    ),
    check(
      "opportunity_location_required_check",
      sql`${table.mode} = 'online' OR ${table.location} IS NOT NULL`,
    ),
    check(
      "opportunity_deadline_required_check",
      sql`${table.isRolling} OR ${table.deadlineAt} IS NOT NULL`,
    ),
    check(
      "opportunity_event_range_check",
      sql`${table.eventStart} IS NULL OR ${table.eventEnd} IS NULL OR ${table.eventEnd} >= ${table.eventStart}`,
    ),
    check(
      "opportunity_funding_range_check",
      sql`${table.fundingMin} IS NULL OR ${table.fundingMax} IS NULL OR ${table.fundingMax} >= ${table.fundingMin}`,
    ),
    check(
      "opportunity_confidence_range_check",
      sql`${table.confidence} IS NULL OR ${table.confidence} BETWEEN 0 AND 1`,
    ),
    check(
      "opportunity_creator_user_check",
      sql`(${table.createdBy} = 'system' AND ${table.createdByUserId} IS NULL) OR (${table.createdBy} = 'user' AND ${table.createdByUserId} IS NOT NULL)`,
    ),
  ],
);

export const opportunitySource = pgTable(
  "opportunity_source",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    opportunityId: uuid("opportunity_id")
      .notNull()
      .references(() => opportunity.id, { onDelete: "cascade" }),
    url: text("url").notNull(),
    verifiedAt: timestamp("verified_at", {
      mode: "date",
      withTimezone: true,
    }),
    createdAt: createdAt(),
  },
  (table) => [
    index("opportunity_source_opportunity_id_idx").on(table.opportunityId),
    uniqueIndex("opportunity_source_url_idx").on(
      table.opportunityId,
      table.url,
    ),
  ],
);

export const userOpportunity = pgTable(
  "user_opportunity",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    opportunityId: uuid("opportunity_id")
      .notNull()
      .references(() => opportunity.id, { onDelete: "cascade" }),
    status: userOpportunityStatusEnum("status").notNull().default("saved"),
    nextStep: text("next_step"),
    note: text("note"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    uniqueIndex("user_opportunity_owner_opportunity_idx").on(
      table.userId,
      table.opportunityId,
    ),
    index("user_opportunity_owner_status_idx").on(table.userId, table.status),
  ],
);
