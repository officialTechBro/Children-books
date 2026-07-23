"use client";

import { Fingerprint, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { AdminAuditEvent } from "@/types/admin-audit";

function resultClass(result: AdminAuditEvent["result"]) {
  if (result === "ALLOWED") return "bg-success/10 text-success";
  return "bg-destructive/10 text-destructive";
}

export function AuditEventDialog({
  event,
  onOpenChange,
}: {
  event: AdminAuditEvent;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="p-0 sm:max-w-lg">
        <DialogHeader className="border-b bg-slate-50 px-5 py-5 sm:px-6">
          <div className="flex items-start gap-3 pr-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Fingerprint aria-hidden="true" />
            </span>
            <div>
              <DialogTitle className="text-lg">Audit event details</DialogTitle>
              <DialogDescription className="mt-1 font-mono text-xs">{event.id}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 px-5 sm:px-6">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
            <div>
              <p className="text-xs text-muted-foreground">Outcome</p>
              <Badge variant="outline" className={`mt-1 ${resultClass(event.result)}`}>
                {event.result}
              </Badge>
            </div>
            <ShieldCheck aria-hidden="true" className="size-6 text-slate-300" />
          </div>
          <dl className="divide-y text-sm">
            {[
              [
                "Occurred",
                new Date(event.occurredAt).toLocaleString("en-NG", {
                  timeZone: "Africa/Lagos",
                }),
              ],
              ["Actor", event.actor],
              ["Action", event.action],
              ["Entity type", event.entityType],
              ["Entity ID", event.entityId],
              ["Reason", event.reason],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr]">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="break-words font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <DialogFooter className="mx-0 mb-0 px-5 sm:px-6">
          <Button type="button" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
