"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSignOut() {
    setIsSigningOut(true);
    setErrorMessage("");

    try {
      const { error } = await authClient.signOut();

      if (error) {
        setErrorMessage("Sesi belum dapat diakhiri. Silakan coba lagi.");
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      setErrorMessage("Sesi belum dapat diakhiri. Silakan coba lagi.");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      {errorMessage ? (
        <span aria-live="polite" className="text-xs text-danger">
          {errorMessage}
        </span>
      ) : null}
      <Button
        disabled={isSigningOut}
        onClick={handleSignOut}
        type="button"
        variant="outline"
      >
        {isSigningOut ? "Keluar..." : "Keluar"}
      </Button>
    </div>
  );
}
