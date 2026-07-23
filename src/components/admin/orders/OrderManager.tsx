"use client";

import {
  Banknote,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  PackageCheck,
  RefreshCw,
  Search,
  Truck,
} from "lucide-react";
import { useMemo, useState } from "react";

import { OrderStatusDialog } from "@/components/admin/orders/OrderStatusDialog";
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
import type { MockOrderStatus } from "@/lib/fixtures";
import type { AdminOrder } from "@/types/admin-order";

const PAGE_SIZE = 5;

const statusLabels: Record<MockOrderStatus, string> = {
  PENDING_PAYMENT: "Pending payment",
  PAID: "Paid",
  PROCESSING: "Processing",
  FULFILLED: "Fulfilled",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
};

function statusClass(status: MockOrderStatus) {
  if (status === "FULFILLED" || status === "PAID") return "bg-success/10 text-success";
  if (status === "CANCELLED" || status === "REFUNDED") return "bg-destructive/10 text-destructive";
  if (status === "PROCESSING") return "bg-primary/10 text-primary";
  return "bg-accent/30 text-amber-700";
}

interface OrderManagerProps {
  initialOrders: readonly AdminOrder[];
  canManage: boolean;
}

export function OrderManager({ initialOrders, canManage }: OrderManagerProps) {
  const [orders, setOrders] = useState<AdminOrder[]>([...initialOrders]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return orders.filter(
      (order) =>
        (status === "ALL" || order.status === status) &&
        (!normalized ||
          order.orderNumber.toLowerCase().includes(normalized) ||
          order.customerName.toLowerCase().includes(normalized) ||
          order.customerEmail.toLowerCase().includes(normalized)),
    );
  }, [orders, query, status]);
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleOrders = filteredOrders.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const paidRevenue = orders
    .filter((order) => order.paidAt !== null)
    .reduce((total, order) => total + order.totalNaira, 0);

  function updateStatus(nextStatus: MockOrderStatus) {
    if (!selectedOrder) return;
    setOrders((current) =>
      current.map((order) =>
        order.id === selectedOrder.id ? { ...order, status: nextStatus } : order,
      ),
    );
    setNotice(`${selectedOrder.orderNumber} is now ${statusLabels[nextStatus].toLowerCase()}.`);
    setSelectedOrder(null);
  }

  return (
    <div className="space-y-6">
      <section>
        <Badge variant="secondary" className="mb-3">
          Order operations
        </Badge>
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Orders</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Track customer and school purchases through payment and fulfilment.
        </p>
      </section>

      <section aria-label="Order summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total orders",
            value: orders.length.toLocaleString("en-NG"),
            icon: ClipboardList,
            tone: "bg-primary/10 text-primary",
          },
          {
            label: "Paid revenue",
            value: formatNaira(paidRevenue),
            icon: Banknote,
            tone: "bg-success/10 text-success",
          },
          {
            label: "Processing",
            value: orders
              .filter((order) => order.status === "PROCESSING")
              .length.toLocaleString("en-NG"),
            icon: RefreshCw,
            tone: "bg-accent/30 text-amber-700",
          },
          {
            label: "Fulfilled",
            value: orders
              .filter((order) => order.status === "FULFILLED")
              .length.toLocaleString("en-NG"),
            icon: Truck,
            tone: "bg-[#ff7a59]/10 text-[#e85d3d]",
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
              placeholder="Search order or customer"
              aria-label="Search orders"
              className="h-10 bg-slate-50 pl-9"
            />
          </div>
          <Select
            value={status}
            onValueChange={(value) => {
              setStatus(value ?? "ALL");
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All statuses</SelectItem>
              {Object.entries(statusLabels).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <CardContent className="px-0">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                <TableHead className="pl-4">Order</TableHead>
                <TableHead className="hidden md:table-cell">Customer</TableHead>
                <TableHead className="hidden xl:table-cell">Date</TableHead>
                <TableHead className="hidden lg:table-cell">Items</TableHead>
                <TableHead className="hidden md:table-cell">Total</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="pr-4 text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="min-w-44 pl-4">
                    <p className="font-semibold">{order.orderNumber}</p>
                    <p className="mt-1 text-xs text-muted-foreground md:hidden">
                      {order.customerName}
                    </p>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-muted-foreground">{order.customerEmail}</p>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground xl:table-cell">
                    {new Intl.DateTimeFormat("en-NG", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }).format(new Date(order.createdAt))}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">{order.itemCount}</TableCell>
                  <TableCell className="hidden font-semibold md:table-cell">
                    {formatNaira(order.totalNaira)}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline" className={statusClass(order.status)}>
                      {statusLabels[order.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!canManage}
                      onClick={() => setSelectedOrder(order)}
                    >
                      <PackageCheck aria-hidden="true" />
                      <span className="hidden lg:inline">Set status</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {visibleOrders.length === 0 ? (
            <div className="grid min-h-60 place-items-center px-4 text-center">
              <div>
                <ClipboardList aria-hidden="true" className="mx-auto size-9 text-slate-300" />
                <p className="mt-3 font-semibold">No orders found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Change the search or status filter and try again.
                </p>
              </div>
            </div>
          ) : null}
        </CardContent>

        <div className="flex flex-col gap-3 border-t px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">
            Showing {(currentPage - 1) * PAGE_SIZE + (visibleOrders.length ? 1 : 0)}–
            {(currentPage - 1) * PAGE_SIZE + visibleOrders.length} of {filteredOrders.length}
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

      {selectedOrder ? (
        <OrderStatusDialog
          key={selectedOrder.id}
          order={selectedOrder}
          open
          onOpenChange={(open) => {
            if (!open) setSelectedOrder(null);
          }}
          onSave={updateStatus}
        />
      ) : null}
    </div>
  );
}
