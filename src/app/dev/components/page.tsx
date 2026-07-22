import { notFound } from "next/navigation";

import { EmptyState } from "@/components/states";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
export const dynamic = "force-dynamic";
export default function ComponentHarnessPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="container-shell space-y-10 py-10">
      <header>
        <Badge>Development only</Badge>
        <h1 className="mt-3 text-3xl font-bold">Design system harness</h1>
        <p className="text-muted">
          Review at 320px, tablet, desktop, 200% zoom, 400% reflow, and reduced motion.
        </p>
      </header>
      <section aria-labelledby="actions">
        <h2 id="actions" className="text-xl font-bold">
          Actions and feedback
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button disabled>Disabled</Button>
          <Button disabled>
            <Spinner /> Loading
          </Button>
        </div>
        <div className="mt-4 grid gap-3">
          <Alert>
            <AlertTitle>Helpful information</AlertTitle>
            <AlertDescription>A clear, non-blocking message.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Action needed</AlertTitle>
            <AlertDescription>Correct the highlighted fields.</AlertDescription>
          </Alert>
        </div>
      </section>
      <Separator />
      <section aria-labelledby="forms" className="max-w-xl">
        <h2 id="forms" className="text-xl font-bold">
          Form controls
        </h2>
        <div className="mt-4 space-y-4">
          <div>
            <Label htmlFor="harness-name">Name</Label>
            <Input id="harness-name" placeholder="Your name" />
          </div>
          <label className="flex items-center gap-3">
            <Checkbox /> Remember me
          </label>
          <div>
            <Label htmlFor="harness-message">Message</Label>
            <Textarea id="harness-message" />
          </div>
        </div>
      </section>
      <section aria-labelledby="states">
        <h2 id="states" className="text-xl font-bold">
          States
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Card>
            <CardContent>
              <Spinner />
              <Skeleton className="mt-4 h-6 w-3/4" />
            </CardContent>
          </Card>
          <EmptyState title="Nothing here yet" description="Try adding your first item." />
        </div>
      </section>
    </main>
  );
}
