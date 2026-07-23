import type { LucideIcon } from "lucide-react";
import { Leaf } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AuthStatusCard({
  icon: Icon,
  title,
  description,
  actionHref,
  actionLabel,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="container-shell flex min-h-screen items-center justify-center py-8">
      <Card className="w-full max-w-md border border-border bg-card shadow-xl">
        <CardHeader className="text-center">
          <AppLink href="/" className="mx-auto mb-5 flex w-fit items-center gap-2 no-underline">
            <span className="grid size-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Leaf aria-hidden="true" />
            </span>
            <span className="font-heading text-xl font-semibold">ChildrenBooks</span>
          </AppLink>
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-secondary">
            <Icon aria-hidden="true" className="text-primary" />
          </span>
          <CardTitle className="mt-3 text-2xl">{title}</CardTitle>
          <p className="mt-2 leading-6 text-muted-foreground">{description}</p>
        </CardHeader>
        <CardContent>
          {children}
          {actionHref && actionLabel && (
            <AppLink
              href={actionHref}
              appearance="button"
              className="mt-5 flex min-h-11 w-full items-center justify-center no-underline"
            >
              {actionLabel}
            </AppLink>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
