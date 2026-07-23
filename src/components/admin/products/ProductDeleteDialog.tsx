"use client";

import { TriangleAlert } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { AdminProduct } from "@/types/admin-product";

interface ProductDeleteDialogProps {
  product: AdminProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function ProductDeleteDialog({
  product,
  open,
  onOpenChange,
  onConfirm,
}: ProductDeleteDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-destructive/10 text-destructive sm:mx-0">
            <TriangleAlert aria-hidden="true" className="size-6" />
          </span>
          <AlertDialogTitle>Delete {product?.name ?? "this product"}?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the product from the mock catalogue. This action cannot be undone during
            the current session.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction onClick={onConfirm} />
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
