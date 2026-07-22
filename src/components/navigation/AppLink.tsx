import NextLink, { type LinkProps } from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

import type { AnchorHTMLAttributes } from "react";

interface AppLinkProps
  extends LinkProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  appearance?: "default" | "subtle" | "button";
}

export function AppLink({ className, appearance = "default", ...props }: AppLinkProps) {
  return (
    <NextLink
      className={cn(
        "rounded-sm underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        appearance === "default" && "text-primary underline hover:no-underline",
        appearance === "subtle" && "text-muted-foreground hover:text-foreground",
        appearance === "button" && buttonVariants(),
        className,
      )}
      {...props}
    />
  );
}
