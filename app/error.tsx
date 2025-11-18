"use client"; // Error boundaries must be Client Components

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { logout } from "@/actions/actions";
import { LegalHeader } from "@/components/legal/header";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  useEffect(() => {
    async function Logout() {
      await logout();
    }
    if (error.message === "Unauthorized") {
      Logout();
    }
  }, [error]);

  return (
    <div className="flex flex-col min-h-[80vh] bg-black">
      <LegalHeader />
      <main className="flex-1 flex flex-col gap-8 items-center justify-center px-4 py-12">
        <div className="text-center space-y-6 max-w-2xl">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-white">
              We are fixing something 🛠️
            </h1>
            <p className="text-xl md:text-2xl font-light text-muted-foreground">
              Check back later
            </p>
          </div>

          {error.message &&
            error.message !== "Unauthorized" &&
            process.env.NODE_ENV === "development" && (
              <p className="text-sm text-muted-foreground/70 mt-4">
                {error.message}
                {error.digest && ` - ${error.digest}`}
              </p>
            )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              onClick={() => reset()}
              className="min-w-[140px]"
              variant="outline"
            >
              Try Again
            </Button>
            <Button
              onClick={() => router.push("/")}
              className="min-w-[140px]"
              variant="outline"
            >
              Go to Home
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
