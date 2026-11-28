import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Masuk",
};

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <section className="w-full max-w-sm">
        <p className="text-center text-sm font-semibold tracking-tight text-primary">
          ORVANTA
        </p>
        <h1 className="mt-8 text-center text-2xl font-semibold tracking-tight">
          Masuk ke ruang kerja
        </h1>
        <p className="mt-2 text-center text-sm text-fg-secondary">
          Gunakan akun owner untuk melanjutkan.
        </p>
        <LoginForm />
      </section>
    </main>
  );
}
