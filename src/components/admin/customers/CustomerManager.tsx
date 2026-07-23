"use client";

import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Search,
  School,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";

import { CustomerStatusDialog } from "@/components/admin/customers/CustomerStatusDialog";
import { formatNaira } from "@/components/storefront/shop/shop-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminCustomer, AdminCustomerStatus } from "@/types/admin-customer";

const PAGE_SIZE = 6;

interface CustomerManagerProps {
  initialCustomers: readonly AdminCustomer[];
  canManage: boolean;
}

function customerType(kind: AdminCustomer["kind"]) {
  return kind
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function CustomerManager({ initialCustomers, canManage }: CustomerManagerProps) {
  const [customers, setCustomers] = useState<AdminCustomer[]>([...initialCustomers]);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<AdminCustomer | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const filteredCustomers = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return customers.filter(
      (customer) =>
        (kind === "ALL" || customer.kind === kind) &&
        (!normalized ||
          customer.name.toLowerCase().includes(normalized) ||
          customer.email.toLowerCase().includes(normalized) ||
          customer.phone.includes(normalized) ||
          customer.city.toLowerCase().includes(normalized)),
    );
  }, [customers, kind, query]);
  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleCustomers = filteredCustomers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const customerKinds = [...new Set(initialCustomers.map((customer) => customer.kind))].sort();

  function updateStatus(status: AdminCustomerStatus) {
    if (!selectedCustomer) return;
    setCustomers((current) =>
      current.map((customer) =>
        customer.id === selectedCustomer.id ? { ...customer, status } : customer,
      ),
    );
    setNotice(`${selectedCustomer.name}'s account is now ${status.toLowerCase()}.`);
    setSelectedCustomer(null);
  }

  return (
    <div className="space-y-6">
      <section>
        <Badge variant="secondary" className="mb-3">
          Customer relationships
        </Badge>
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Customers</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Understand the parents, teachers, and schools learning with ChildrenBooks.
        </p>
      </section>

      <section aria-label="Customer summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total customers",
            value: customers.length.toLocaleString("en-NG"),
            icon: Users,
            tone: "bg-primary/10 text-primary",
          },
          {
            label: "Parents",
            value: customers
              .filter((customer) => customer.kind === "PARENT")
              .length.toLocaleString("en-NG"),
            icon: UserRound,
            tone: "bg-[#ff7a59]/10 text-[#e85d3d]",
          },
          {
            label: "Teachers",
            value: customers
              .filter((customer) => customer.kind === "TEACHER")
              .length.toLocaleString("en-NG"),
            icon: GraduationCap,
            tone: "bg-accent/30 text-amber-700",
          },
          {
            label: "School buyers",
            value: customers
              .filter((customer) => customer.kind === "SCHOOL_BUYER")
              .length.toLocaleString("en-NG"),
            icon: School,
            tone: "bg-success/10 text-success",
          },
        ].map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} className="border-0 shadow-sm ring-1 ring-slate-200/80">
              <CardContent className="flex items-center gap-3">
                <span className={`grid size-10 place-items-center rounded-xl ${metric.tone}`}>
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <p className="text-xl font-bold">{metric.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {notice ? (
        <div
          role="status"
          className="flex items-center justify-between rounded-xl border border-primary/15 bg-primary/5 px-4 py-3 text-sm text-primary"
        >
          <span>{notice}</span>
          <Button variant="ghost" size="sm" onClick={() => setNotice(null)}>
            Dismiss
          </Button>
        </div>
      ) : null}

      <Card className="gap-0 border-0 py-0 shadow-sm ring-1 ring-slate-200/80">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search customer, email, phone, or city"
              aria-label="Search customers"
              className="h-10 bg-slate-50 pl-9"
            />
          </div>
          <Select
            value={kind}
            onValueChange={(value) => {
              setKind(value ?? "ALL");
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All customer types</SelectItem>
              {customerKinds.map((value) => (
                <SelectItem key={value} value={value}>
                  {customerType(value)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <CardContent className="px-0">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                <TableHead className="pl-4">Customer</TableHead>
                <TableHead className="hidden md:table-cell">Type</TableHead>
                <TableHead className="hidden xl:table-cell">Location</TableHead>
                <TableHead className="hidden lg:table-cell">Orders</TableHead>
                <TableHead className="hidden md:table-cell">Total spent</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="pr-4 text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="min-w-48 pl-4">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary font-semibold text-primary">
                        {customer.name
                          .split(/\s+/)
                          .map((part) => part.charAt(0))
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{customer.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{customer.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {customerType(customer.kind)}
                  </TableCell>
                  <TableCell className="hidden xl:table-cell">
                    {customer.city}, {customer.state}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">{customer.orderCount}</TableCell>
                  <TableCell className="hidden font-semibold md:table-cell">
                    {formatNaira(customer.totalSpentNaira)}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge
                      variant="outline"
                      className={
                        customer.status === "ACTIVE"
                          ? "bg-success/10 text-success"
                          : "bg-destructive/10 text-destructive"
                      }
                    >
                      {customer.status === "ACTIVE" ? "Active" : "Suspended"}
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedCustomer(customer)}
                    >
                      <ShieldCheck aria-hidden="true" />
                      <span className="hidden lg:inline">Manage</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {visibleCustomers.length === 0 ? (
            <div className="grid min-h-60 place-items-center px-4 text-center">
              <div>
                <Users aria-hidden="true" className="mx-auto size-9 text-slate-300" />
                <p className="mt-3 font-semibold">No customers found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Change the search or customer-type filter and try again.
                </p>
              </div>
            </div>
          ) : null}
        </CardContent>

        <div className="flex flex-col gap-3 border-t px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">
            Showing {(currentPage - 1) * PAGE_SIZE + (visibleCustomers.length ? 1 : 0)}–
            {(currentPage - 1) * PAGE_SIZE + visibleCustomers.length} of {filteredCustomers.length}
          </p>
          <Pagination className="mx-0 w-auto justify-start sm:justify-end">
            <PaginationContent>
              <PaginationItem>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous page"
                  disabled={currentPage === 1}
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                >
                  <ChevronLeft />
                </Button>
              </PaginationItem>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                <PaginationItem key={pageNumber}>
                  <Button
                    variant={pageNumber === currentPage ? "default" : "ghost"}
                    size="icon"
                    aria-label={`Page ${pageNumber}`}
                    aria-current={pageNumber === currentPage ? "page" : undefined}
                    onClick={() => setPage(pageNumber)}
                  >
                    {pageNumber}
                  </Button>
                </PaginationItem>
              ))}
              <PaginationItem>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next page"
                  disabled={currentPage === totalPages}
                  onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                >
                  <ChevronRight />
                </Button>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </Card>

      {selectedCustomer ? (
        <CustomerStatusDialog
          key={selectedCustomer.id}
          customer={selectedCustomer}
          canManage={canManage}
          onOpenChange={(open) => {
            if (!open) setSelectedCustomer(null);
          }}
          onSave={updateStatus}
        />
      ) : null}
    </div>
  );
}
