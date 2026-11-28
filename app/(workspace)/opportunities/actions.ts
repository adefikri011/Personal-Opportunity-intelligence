"use server";

import { redirect } from "next/navigation";

import { getCurrentSession } from "@/lib/auth/session";
import { localDateTimeToDate } from "@/lib/opportunities/datetime";
import { createOpportunitySchema } from "@/lib/opportunities/validation";
import { transactionDb } from "@/lib/db/transaction";
import {
  opportunity,
  opportunitySource,
  userOpportunity,
} from "@/lib/db/schema/opportunities";

export type OpportunityFormState = {
  fieldErrors: Record<string, string>;
  message: string;
};

function getString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function createOpportunity(
  _previousState: OpportunityFormState,
  formData: FormData,
): Promise<OpportunityFormState> {
  const session = await getCurrentSession();

  if (!session) redirect("/login");

  const parsed = createOpportunitySchema.safeParse({
    title: getString(formData, "title"),
    organizer: getString(formData, "organizer"),
    type: getString(formData, "type"),
    mode: getString(formData, "mode"),
    location: getString(formData, "location"),
    description: getString(formData, "description"),
    deadlineAt: getString(formData, "deadlineAt"),
    isRolling: formData.has("isRolling"),
    eventStart: getString(formData, "eventStart"),
    eventEnd: getString(formData, "eventEnd"),
    timezone: getString(formData, "timezone"),
    registrationUrl: getString(formData, "registrationUrl"),
    sourceUrl: getString(formData, "sourceUrl"),
    funding: getString(formData, "funding"),
    fundingMin: getString(formData, "fundingMin"),
    fundingMax: getString(formData, "fundingMax"),
    eligibility: getString(formData, "eligibility"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }

    return { fieldErrors, message: "Periksa kembali data yang ditandai." };
  }

  const input = parsed.data;
  const deadlineAt = input.isRolling
    ? null
    : localDateTimeToDate(input.deadlineAt, input.timezone);

  if (!input.isRolling && (!deadlineAt || deadlineAt < new Date())) {
    return {
      fieldErrors: {
        deadlineAt: deadlineAt
          ? "Deadline harus berada di masa depan."
          : "Tanggal dan waktu deadline tidak valid.",
      },
      message: "Periksa kembali deadline peluang.",
    };
  }

  try {
    await transactionDb.transaction(async (tx) => {
      const [createdOpportunity] = await tx
        .insert(opportunity)
        .values({
          title: input.title,
          organizer: input.organizer,
          type: input.type,
          mode: input.mode,
          location: input.location || null,
          description: input.description || null,
          deadlineAt,
          isRolling: input.isRolling,
          eventStart: input.eventStart || null,
          eventEnd: input.eventEnd || null,
          timezone: input.timezone,
          registrationUrl: input.registrationUrl || null,
          funding: input.funding || null,
          fundingMin: input.fundingMin,
          fundingMax: input.fundingMax,
          eligibility: input.eligibility || null,
          createdBy: "user",
          createdByUserId: session.user.id,
        })
        .returning({ id: opportunity.id });

      await tx.insert(opportunitySource).values({
        opportunityId: createdOpportunity.id,
        url: input.sourceUrl,
      });

      await tx.insert(userOpportunity).values({
        opportunityId: createdOpportunity.id,
        userId: session.user.id,
        status: "saved",
      });
    });
  } catch (error) {
    console.error("Failed to create opportunity.", error);
    return {
      fieldErrors: {},
      message: "Peluang belum tersimpan. Silakan coba lagi.",
    };
  }

  redirect("/opportunities?created=1");
}
