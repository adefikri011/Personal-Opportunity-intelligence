import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { getCurrentSession } from "@/lib/auth/session";

export const instant = false;

export default async function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  const currentSession = await getCurrentSession();

  if (!currentSession) {
    redirect("/login");
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex min-h-14 items-center justify-between border-b px-4 sm:px-8">
        <span className="text-sm font-semibold tracking-tight">ORVANTA</span>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-fg-secondary sm:inline">
            {currentSession.user.name}
          </span>
          <SignOutButton />
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-8">
        {children}
      </main>
    </div>
  );
}
