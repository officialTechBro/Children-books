"use client";

import { MapPin, ShieldCheck, ShoppingBag, UserRound } from "lucide-react";
import { useState } from "react";

import { formatNaira } from "@/components/storefront/shop/shop-data";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AdminCustomer, AdminCustomerStatus } from "@/types/admin-customer";

interface CustomerStatusDialogProps {
  customer: AdminCustomer;
  canManage: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (status: AdminCustomerStatus) => void;
}

export function CustomerStatusDialog({
  customer,
  canManage,
  onOpenChange,
  onSave,
}: CustomerStatusDialogProps) {
  const [status, setStatus] = useState<AdminCustomerStatus>(customer.status);

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="p-0 sm:max-w-lg">
        <DialogHeader className="border-b bg-slate-50 px-5 py-5 sm:px-6">
          <div className="flex items-start gap-3 pr-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
              <UserRound aria-hidden="true" />
            </span>
            <div>
              <DialogTitle className="text-lg">{customer.name}</DialogTitle>
              <DialogDescription className="mt-1">{customer.email}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-5 px-5 sm:px-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-muted-foreground">Customer type</p>
              <p className="mt-1 font-semibold capitalize">
                {customer.kind.toLowerCase().replaceAll("_", " ")}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs text-muted-foreground">Email verification</p>
              <div className="mt-1 flex items-center gap-2 font-semibold">
                <ShieldCheck aria-hidden="true" className="size-4 text-success" />
                {customer.emailVerified ? "Verified" : "Not verified"}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin aria-hidden="true" className="size-3.5" /> Location
              </p>
              <p className="mt-1 font-semibold">
                {customer.city}, {customer.state}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <ShoppingBag aria-hidden="true" className="size-3.5" /> Purchase history
              </p>
              <p className="mt-1 font-semibold">
                {customer.orderCount} orders · {formatNaira(customer.totalSpentNaira)}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Account status</p>
              {!canManage ? <Badge variant="outline">View only</Badge> : null}
            </div>
            <Select
              value={status}
              disabled={!canManage}
              onValueChange={(value) => setStatus((value ?? "ACTIVE") as AdminCustomerStatus)}
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="SUSPENDED">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Suspension maps to the user&apos;s disabled state in the database.
            </p>
          </div>
        </div>

        <DialogFooter className="mx-0 mb-0 px-5 sm:px-6">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {canManage ? (
            <Button
              type="button"
              onClick={() => {
                onSave(status);
                onOpenChange(false);
              }}
            >
              Save status
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
