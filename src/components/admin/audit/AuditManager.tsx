"use client";

import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Fingerprint,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import { useMemo, useState } from "react";

import { AuditEventDialog } from "@/components/admin/audit/AuditEventDialog";
import { AppLink } from "@/components/navigation/AppLink";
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
import type { AdminAuditEvent } from "@/types/admin-audit";

const PAGE_SIZE = 5;

function resultClass(result: AdminAuditEvent["result"]) {
  if (result === "ALLOWED") return "bg-success/10 text-success";
  return "bg-destructive/10 text-destructive";
}

export function AuditManager({
  initialEvents,
  canExport,
}: {
  initialEvents: readonly AdminAuditEvent[];
  canExport: boolean;
}) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState<AdminAuditEvent | null>(null);

  const filteredEvents = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return initialEvents.filter(
      (event) =>
        (result === "ALL" || event.result === result) &&
        (!normalized ||
          event.actor.toLowerCase().includes(normalized) ||
          event.action.toLowerCase().includes(normalized) ||
          event.entityType.toLowerCase().includes(normalized) ||
          event.entityId.toLowerCase().includes(normalized) ||
          event.reason.toLowerCase().includes(normalized)),
    );
  }, [initialEvents, query, result]);
  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleEvents = filteredEvents.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-3">
            Tamper-evident evidence
          </Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Audit activity
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Review redacted administrative and security events across ChildrenBooks.
          </p>
        </div>
        {canExport ? (
          <Button
            nativeButton={false}
            size="lg"
            variant="outline"
            render={<AppLink href="/api/admin/audit/export" />}
          >
            <Download aria-hidden="true" />
            Export CSV
          </Button>
        ) : null}
      </section>

      <section aria-label="Audit summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total events",
            value: initialEvents.length,
            icon: Fingerprint,
            tone: "bg-primary/10 text-primary",
          },
          {
            label: "Allowed",
            value: initialEvents.filter((event) => event.result === "ALLOWED").length,
            icon: ShieldCheck,
            tone: "bg-success/10 text-success",
          },
          {
            label: "Denied or failed",
            value: initialEvents.filter((event) => event.result !== "ALLOWED").length,
            icon: ShieldAlert,
            tone: "bg-destructive/10 text-destructive",
          },
          {
            label: "Human actors",
            value: new Set(
              initialEvents.filter((event) => event.actor !== "System").map((event) => event.actor),
            ).size,
            icon: UserCog,
            tone: "bg-accent/30 text-amber-700",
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
                  <p className="text-xl font-bold">{metric.value.toLocaleString("en-NG")}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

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
              placeholder="Search actor, action, entity, or reason"
              aria-label="Search audit activity"
              className="h-10 bg-slate-50 pl-9"
            />
          </div>
          <Select
            value={result}
            onValueChange={(value) => {
              setResult(value ?? "ALL");
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All outcomes</SelectItem>
              <SelectItem value="ALLOWED">Allowed</SelectItem>
              <SelectItem value="DENIED">Denied</SelectItem>
              <SelectItem value="FAILED">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <CardContent className="px-0">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                <TableHead className="pl-4">Activity</TableHead>
                <TableHead className="hidden md:table-cell">Actor</TableHead>
                <TableHead className="hidden lg:table-cell">Target</TableHead>
                <TableHead className="hidden xl:table-cell">Time</TableHead>
                <TableHead className="hidden sm:table-cell">Result</TableHead>
                <TableHead className="pr-4 text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleEvents.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="min-w-48 pl-4">
                    <p className="font-mono text-xs font-semibold text-foreground">
                      {event.action}
                    </p>
                    <p className="mt-1 line-clamp-1 max-w-xs text-xs text-muted-foreground">
                      {event.reason}
                    </p>
                  </TableCell>
                  <TableCell className="hidden font-medium md:table-cell">{event.actor}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <p>{event.entityType}</p>
                    <p className="font-mono text-xs text-muted-foreground">{event.entityId}</p>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground xl:table-cell">
                    {new Intl.DateTimeFormat("en-NG", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                      timeZone: "Africa/Lagos",
                    }).format(new Date(event.occurredAt))}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="outline" className={resultClass(event.result)}>
                      {event.result}
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    <Button variant="outline" size="sm" onClick={() => setSelectedEvent(event)}>
                      <Eye aria-hidden="true" />
                      <span className="hidden lg:inline">View</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {visibleEvents.length === 0 ? (
            <div className="grid min-h-60 place-items-center px-4 text-center">
              <div>
                <Fingerprint aria-hidden="true" className="mx-auto size-9 text-slate-300" />
                <p className="mt-3 font-semibold">No audit events found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Change the search or outcome filter and try again.
                </p>
              </div>
            </div>
          ) : null}
        </CardContent>

        <div className="flex flex-col gap-3 border-t px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">
            Showing {(currentPage - 1) * PAGE_SIZE + (visibleEvents.length ? 1 : 0)}–
            {(currentPage - 1) * PAGE_SIZE + visibleEvents.length} of {filteredEvents.length}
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

      {selectedEvent ? (
        <AuditEventDialog
          key={selectedEvent.id}
          event={selectedEvent}
          onOpenChange={(open) => {
            if (!open) setSelectedEvent(null);
          }}
        />
      ) : null}
    </div>
  );
}
