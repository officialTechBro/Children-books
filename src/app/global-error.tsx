"use client";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Global application error", { digest: error.digest });
  }, [error]);
  return (
    <html lang="en">
      <body className="min-h-dvh bg-background p-6 text-foreground">
        <main className="mx-auto mt-20 max-w-lg rounded-lg border bg-surface p-6 text-center">
          <h1 className="text-2xl font-bold">ChildrenBooks needs a moment</h1>
          <p className="mt-3 text-muted">A temporary problem stopped the store from loading.</p>
          <Button onClick={unstable_retry} className="mt-6">
            Try again
          </Button>
        </main>
      </body>
    </html>
  );
}
