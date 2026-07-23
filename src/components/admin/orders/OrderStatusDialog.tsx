"use client";

import { ClipboardCheck } from "lucide-react";
import { useState } from "react";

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
import type { MockOrderStatus } from "@/lib/fixtures";
import type { AdminOrder } from "@/types/admin-order";

const orderStatuses: readonly { value: MockOrderStatus; label: string }[] = [
  { value: "PENDING_PAYMENT", label: "Pending payment" },
  { value: "PAID", label: "Paid" },
  { value: "PROCESSING", label: "Processing" },
  { value: "FULFILLED", label: "Fulfilled" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "REFUNDED", label: "Refunded" },
];

interface OrderStatusDialogProps {
  order: AdminOrder | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (status: MockOrderStatus) => void;
}

export function OrderStatusDialog({ order, open, onOpenChange, onSave }: OrderStatusDialogProps) {
  const [status, setStatus] = useState<MockOrderStatus>(order?.status ?? "PROCESSING");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 sm:max-w-md">
        <DialogHeader className="border-b bg-slate-50 px-5 py-5">
          <div className="flex items-start gap-3 pr-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
              <ClipboardCheck aria-hidden="true" />
            </span>
            <div>
              <DialogTitle className="text-lg">Update order status</DialogTitle>
              <DialogDescription className="mt-1">
                Set the fulfilment state for {order?.orderNumber ?? "this order"}.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-3 px-5">
          <Select
            value={status}
            onValueChange={(value) => setStatus((value ?? "PROCESSING") as MockOrderStatus)}
          >
            <SelectTrigger className="h-10 w-full" aria-label="Order status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {orderStatuses.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs leading-5 text-muted-foreground">
            Status changes are reflected in this fixture-backed admin session and will map to the
            order update transaction in the database.
          </p>
        </div>

        <DialogFooter className="mx-0 mb-0 px-5">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => {
              onSave(status);
              onOpenChange(false);
            }}
          >
            Save status
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
