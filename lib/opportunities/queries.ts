import "server-only";

import { and, desc, eq, or } from "drizzle-orm";
import { redirect } from "next/navigation";

import { db } from "@/lib/db";
import { opportunity, userOpportunity } from "@/lib/db/schema/opportunities";
import { getCurrentSession } from "@/lib/auth/session";

export async function getMyOpportunities() {
  const session = await getCurrentSession();

  if (!session) redirect("/login");

  return db
    .select({
      id: opportunity.id,
      title: opportunity.title,
      organizer: opportunity.organizer,
      type: opportunity.type,
      mode: opportunity.mode,
      timezone: opportunity.timezone,
      deadlineAt: opportunity.deadlineAt,
      isRolling: opportunity.isRolling,
      registrationUrl: opportunity.registrationUrl,
      status: userOpportunity.status,
    })
    .from(userOpportunity)
    .innerJoin(opportunity, eq(userOpportunity.opportunityId, opportunity.id))
    .where(
      and(
        eq(userOpportunity.userId, session.user.id),
        or(
          eq(opportunity.createdBy, "system"),
          eq(opportunity.createdByUserId, session.user.id),
        ),
      ),
    )
    .orderBy(desc(userOpportunity.createdAt))
    .limit(100);
}
