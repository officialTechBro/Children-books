"use client";
import { useEffect } from "react";

import { ErrorState } from "@/components/states";
export default function ErrorBoundary({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Route error", { digest: error.digest });
  }, [error]);
  return (
    <main className="container-shell py-20">
      <ErrorState
        title="Something went wrong"
        description="We couldn’t load this page. Your information is safe."
        action={{ label: "Try again", onClick: unstable_retry }}
      />
    </main>
  );
}
