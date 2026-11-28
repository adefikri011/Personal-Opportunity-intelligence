CREATE TYPE "public"."opportunity_creator" AS ENUM('system', 'user');--> statement-breakpoint
CREATE TYPE "public"."opportunity_funding" AS ENUM('full', 'partial', 'none');--> statement-breakpoint
CREATE TYPE "public"."opportunity_mode" AS ENUM('online', 'onsite', 'hybrid');--> statement-breakpoint
CREATE TYPE "public"."opportunity_record_status" AS ENUM('pending_review', 'published', 'closed', 'archived', 'rejected');--> statement-breakpoint
CREATE TYPE "public"."opportunity_type" AS ENUM('competition', 'scholarship', 'internship', 'hackathon', 'conference', 'exchange', 'volunteering', 'fellowship', 'training', 'research', 'other');--> statement-breakpoint
CREATE TYPE "public"."user_opportunity_status" AS ENUM('saved', 'preparing', 'applied', 'in_review', 'accepted', 'rejected', 'withdrawn', 'missed');--> statement-breakpoint
CREATE TABLE "opportunity" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"organizer" text NOT NULL,
	"type" "opportunity_type" NOT NULL,
	"description" text,
	"mode" "opportunity_mode" NOT NULL,
	"location" text,
	"registration_url" text,
	"deadline_at" timestamp with time zone,
	"is_rolling" boolean DEFAULT false NOT NULL,
	"event_start" date,
	"event_end" date,
	"timezone" text DEFAULT 'Asia/Jakarta' NOT NULL,
	"funding" "opportunity_funding",
	"funding_min" numeric(14, 0),
	"funding_max" numeric(14, 0),
	"currency" text DEFAULT 'IDR' NOT NULL,
	"eligibility" text,
	"record_status" "opportunity_record_status" DEFAULT 'published' NOT NULL,
	"confidence" numeric(3, 2),
	"created_by" "opportunity_creator" DEFAULT 'user' NOT NULL,
	"created_by_user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "opportunity_title_length_check" CHECK (char_length("opportunity"."title") BETWEEN 3 AND 120),
	CONSTRAINT "opportunity_organizer_length_check" CHECK (char_length("opportunity"."organizer") BETWEEN 2 AND 100),
	CONSTRAINT "opportunity_location_required_check" CHECK ("opportunity"."mode" = 'online' OR "opportunity"."location" IS NOT NULL),
	CONSTRAINT "opportunity_deadline_required_check" CHECK ("opportunity"."is_rolling" OR "opportunity"."deadline_at" IS NOT NULL),
	CONSTRAINT "opportunity_event_range_check" CHECK ("opportunity"."event_start" IS NULL OR "opportunity"."event_end" IS NULL OR "opportunity"."event_end" >= "opportunity"."event_start"),
	CONSTRAINT "opportunity_funding_range_check" CHECK ("opportunity"."funding_min" IS NULL OR "opportunity"."funding_max" IS NULL OR "opportunity"."funding_max" >= "opportunity"."funding_min"),
	CONSTRAINT "opportunity_confidence_range_check" CHECK ("opportunity"."confidence" IS NULL OR "opportunity"."confidence" BETWEEN 0 AND 1),
	CONSTRAINT "opportunity_creator_user_check" CHECK (("opportunity"."created_by" = 'system' AND "opportunity"."created_by_user_id" IS NULL) OR ("opportunity"."created_by" = 'user' AND "opportunity"."created_by_user_id" IS NOT NULL))
);
--> statement-breakpoint
CREATE TABLE "opportunity_source" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"opportunity_id" uuid NOT NULL,
	"url" text NOT NULL,
	"verified_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_opportunity" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"opportunity_id" uuid NOT NULL,
	"status" "user_opportunity_status" DEFAULT 'saved' NOT NULL,
	"next_step" text,
	"note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "opportunity" ADD CONSTRAINT "opportunity_created_by_user_id_user_id_fk" FOREIGN KEY ("created_by_user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "opportunity_source" ADD CONSTRAINT "opportunity_source_opportunity_id_opportunity_id_fk" FOREIGN KEY ("opportunity_id") REFERENCES "public"."opportunity"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_opportunity" ADD CONSTRAINT "user_opportunity_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_opportunity" ADD CONSTRAINT "user_opportunity_opportunity_id_opportunity_id_fk" FOREIGN KEY ("opportunity_id") REFERENCES "public"."opportunity"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "opportunity_deadline_idx" ON "opportunity" USING btree ("deadline_at");--> statement-breakpoint
CREATE INDEX "opportunity_creator_user_idx" ON "opportunity" USING btree ("created_by","created_by_user_id");--> statement-breakpoint
CREATE INDEX "opportunity_source_opportunity_id_idx" ON "opportunity_source" USING btree ("opportunity_id");--> statement-breakpoint
CREATE UNIQUE INDEX "opportunity_source_url_idx" ON "opportunity_source" USING btree ("opportunity_id","url");--> statement-breakpoint
CREATE UNIQUE INDEX "user_opportunity_owner_opportunity_idx" ON "user_opportunity" USING btree ("user_id","opportunity_id");--> statement-breakpoint
CREATE INDEX "user_opportunity_owner_status_idx" ON "user_opportunity" USING btree ("user_id","status");