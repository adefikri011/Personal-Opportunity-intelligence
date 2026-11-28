import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-2 max-w-prose text-sm text-fg-secondary">
        Ruang kerja pribadi ORVANTA untuk mencatat dan memantau peluang.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link className={buttonVariants()} href="/opportunities">
          Lihat Peluang Saya
        </Link>
        <Link
          className={buttonVariants({ variant: "outline" })}
          href="/opportunities/new"
        >
          Tambah peluang
        </Link>
      </div>
    </section>
  );
}
