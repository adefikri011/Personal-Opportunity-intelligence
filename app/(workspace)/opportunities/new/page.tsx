import type { Metadata } from "next";
import Link from "next/link";

import { OpportunityForm } from "@/components/opportunities/opportunity-form";

export const metadata: Metadata = {
  title: "Tambah peluang",
};

export default function NewOpportunityPage() {
  return (
    <section className="mx-auto max-w-3xl">
      <Link
        className="text-sm text-fg-secondary underline-offset-4 hover:text-foreground hover:underline"
        href="/opportunities"
      >
        Kembali ke Peluang Saya
      </Link>
      <header className="mb-8 mt-5">
        <h1 className="text-2xl font-semibold tracking-tight">
          Tambah peluang
        </h1>
        <p className="mt-2 text-sm text-fg-secondary">
          Catat peluang dan simpan tautan sumbernya untuk ditinjau kembali.
        </p>
      </header>
      <div className="rounded-xl border bg-card p-5 sm:p-8">
        <OpportunityForm />
      </div>
    </section>
  );
}
