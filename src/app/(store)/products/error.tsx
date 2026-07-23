"use client";

import { AlertCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function ProductsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset(): void;
}) {
  return (
    <div className="container-shell py-16">
      <Alert variant="destructive" className="mx-auto max-w-xl">
        <AlertCircle aria-hidden="true" />
        <AlertTitle>Products could not be loaded</AlertTitle>
        <AlertDescription>
          Please try again. Your filters have not been submitted as an order.
          <Button type="button" variant="outline" onClick={reset} className="mt-4 w-full">
            Try loading products again
          </Button>
        </AlertDescription>
      </Alert>
    </div>
  );
}
