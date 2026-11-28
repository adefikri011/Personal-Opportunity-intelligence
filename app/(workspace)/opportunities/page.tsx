import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { getMyOpportunities } from "@/lib/opportunities/queries";
import {
  opportunityModeLabels,
  opportunityStatusLabels,
  opportunityTypeLabels,
} from "@/lib/opportunities/constants";

export const metadata: Metadata = {
  title: "Peluang Saya",
};

function formatDeadline(deadlineAt: Date, timeZone: string) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(deadlineAt);
}

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string | string[] }>;
}) {
  const [opportunities, params] = await Promise.all([
    getMyOpportunities(),
    searchParams,
  ]);
  const created = params.created === "1";

  return (
    <section>
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Peluang Saya
          </h1>
          <p className="mt-2 text-sm text-fg-secondary">
            Peluang yang kamu catat dan pantau.
          </p>
        </div>
        <Link className={buttonVariants()} href="/opportunities/new">
          Tambah peluang
        </Link>
      </header>

      {created ? (
        <p
          aria-live="polite"
          className="mt-6 rounded-lg border border-success/20 bg-success-subtle px-4 py-3 text-sm text-success"
        >
          Peluang berhasil disimpan.
        </p>
      ) : null}

      {opportunities.length ? (
        <ul className="mt-8 divide-y rounded-xl border bg-card">
          {opportunities.map((item) => (
            <li
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              key={item.id}
            >
              <div className="min-w-0">
                <h2 className="truncate font-medium">{item.title}</h2>
                <p className="mt-1 text-sm text-fg-secondary">
                  {item.organizer} <span aria-hidden="true">·</span>{" "}
                  {opportunityTypeLabels[item.type]}{" "}
                  <span aria-hidden="true">·</span>{" "}
                  {opportunityModeLabels[item.mode]}
                </p>
                <p className="mt-1 text-xs text-fg-tertiary">
                  {item.isRolling || !item.deadlineAt
                    ? "Tanpa deadline tetap"
                    : `Deadline ${formatDeadline(item.deadlineAt, item.timezone)}`}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
                  {opportunityStatusLabels[item.status]}
                </span>
                {item.registrationUrl ? (
                  <a
                    className={buttonVariants({
                      size: "sm",
                      variant: "outline",
                    })}
                    href={item.registrationUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Pendaftaran
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed px-6 py-12 text-center">
          <h2 className="font-medium">Belum ada peluang tersimpan</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-fg-secondary">
            Catat peluang pertama beserta tautan sumber agar informasinya mudah
            ditemukan kembali.
          </p>
          <Link
            className={`${buttonVariants()} mt-5`}
            href="/opportunities/new"
          >
            Tambah peluang
          </Link>
        </div>
      )}
    </section>
  );
}
