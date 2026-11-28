import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-2 max-w-prose text-sm text-fg-secondary">
        Ruang kerja pribadi ORVANTA siap digunakan. Fitur peluang akan dibangun
        pada tahap berikutnya.
      </p>
    </section>
  );
}
