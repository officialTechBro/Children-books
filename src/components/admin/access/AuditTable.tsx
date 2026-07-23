"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { AUDIT_FIXTURES } from "./access-fixtures";

export function AuditTable() {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return AUDIT_FIXTURES;
    return AUDIT_FIXTURES.filter((row) =>
      Object.values(row).some((value) => value.toLowerCase().includes(normalized)),
    );
  }, [query]);

  return (
    <Card>
      <CardContent>
        <div className="relative mb-5 max-w-lg">
          <Search
            className="absolute left-3 top-3 size-5 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search actor, action, target, or reason"
            aria-label="Search audit activity"
            className="pl-10"
          />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>Actor</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Target</TableHead>
              <TableHead>Result</TableHead>
              <TableHead>Reason</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.occurredAt}</TableCell>
                <TableCell className="font-medium">{row.actor}</TableCell>
                <TableCell>
                  <code>{row.action}</code>
                </TableCell>
                <TableCell>{row.target}</TableCell>
                <TableCell>
                  <Badge variant={row.result === "Denied" ? "destructive" : "secondary"}>
                    {row.result}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-xs whitespace-normal">{row.reason}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {rows.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No audit activity matches your search.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
