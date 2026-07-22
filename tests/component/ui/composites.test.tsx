import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { DataTable } from "@/components/ui/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

describe("shadcn composite components", () => {
  it("operates menus from the keyboard", async () => {
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Archive</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    const user = userEvent.setup();
    await user.tab();
    await user.keyboard("{Enter}");
    expect(await screen.findByRole("menuitem", { name: "Edit" })).toBeInTheDocument();
  });

  it("labels tabs, pagination, and responsive tabular data", async () => {
    render(
      <>
        <Tabs defaultValue="details">
          <TabsList>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="safety">Safety</TabsTrigger>
          </TabsList>
          <TabsContent value="details">Learning details</TabsContent>
          <TabsContent value="safety">Safety information</TabsContent>
        </Tabs>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationLink href="?page=2" isActive>
                2
              </PaginationLink>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <DataTable
          caption="Products"
          columns={[
            {
              key: "name",
              header: "Name",
              render: (row: { id: string; name: string }) => row.name,
            },
          ]}
          rows={[{ id: "1", name: "Number cards" }]}
          getRowKey={(row) => row.id}
        />
      </>,
    );
    await userEvent.setup().click(screen.getByRole("tab", { name: "Safety" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Safety information");
    expect(screen.getByRole("navigation", { name: "pagination" })).toBeInTheDocument();
    expect(screen.getByRole("table", { name: "Products" })).toBeInTheDocument();
  });
});
