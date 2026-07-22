import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AppLink } from "@/components/navigation/AppLink";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

describe("shadcn UI primitives", () => {
  it("exposes semantic states and keyboard-operable actions", async () => {
    const onClick = vi.fn();
    render(
      <>
        <Button onClick={onClick}>Add to cart</Button>
        <Button disabled>
          <Spinner /> Save
        </Button>
        <AppLink href="/products">Products</AppLink>
        <Badge>New</Badge>
        <Card>
          <CardContent>Details</CardContent>
        </Card>
        <Separator />
        <Skeleton data-testid="skeleton" />
        <Alert variant="destructive">
          <AlertTitle>Problem</AlertTitle>
          <AlertDescription>Try again</AlertDescription>
        </Alert>
      </>,
    );
    await userEvent.setup().tab();
    expect(screen.getByRole("button", { name: "Add to cart" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByRole("alert")).toHaveTextContent("Problem");
  });

  it("prevents interaction while disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Unavailable
      </Button>,
    );
    await userEvent.setup().click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });
});
