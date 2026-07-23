"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, PackagePlus, Send } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { AdminProduct, AdminProductFormValues } from "@/types/admin-product";

const productSchema = z.object({
  name: z.string().trim().min(2, "Enter a product name."),
  description: z.string().trim().min(20, "Enter a helpful product description."),
  benefits: z
    .array(z.string().trim().min(2))
    .min(1, "Select at least one benefit.")
    .max(3, "Select no more than three benefits."),
  category: z.string().trim().min(2, "Select a category."),
  ageRange: z.string().trim().min(2, "Select an age range."),
  badge: z.enum(["Bestseller", "New", "Sale"]).nullable(),
  priceNaira: z.number().positive("Price must be greater than zero."),
  stockQuantity: z.number().int().min(0, "Stock cannot be negative."),
  publicationStatus: z.enum(["PUBLISHED", "DRAFT"]),
  imageUrl: z.string().min(1, "Choose a product image."),
  videoUrl: z.union([z.literal(""), z.url("Enter a complete video URL.")]),
});

interface ProductFormDialogProps {
  open: boolean;
  product: AdminProduct | null;
  generatedSku: string;
  categories: readonly string[];
  ageRanges: readonly string[];
  benefits: readonly string[];
  onOpenChange: (open: boolean) => void;
  onSave: (values: AdminProductFormValues) => void;
}

const defaultValues: AdminProductFormValues = {
  name: "",
  description: "",
  benefits: [],
  category: "",
  ageRange: "",
  badge: null,
  priceNaira: 0,
  stockQuantity: 0,
  publicationStatus: "DRAFT",
  imageUrl: "",
  videoUrl: "",
};

export function ProductFormDialog({
  open,
  product,
  generatedSku,
  categories,
  ageRanges,
  benefits,
  onOpenChange,
  onSave,
}: ProductFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm<AdminProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues,
  });

  useEffect(() => {
    reset(
      product
        ? {
            name: product.name,
            description: product.description,
            benefits: [...product.benefits],
            category: product.category,
            ageRange: product.ageRange,
            badge: product.badge,
            priceNaira: product.priceNaira,
            stockQuantity: product.stockQuantity,
            publicationStatus: product.publicationStatus,
            imageUrl: product.imageUrl,
            videoUrl: product.videoUrl,
          }
        : defaultValues,
    );
  }, [open, product, reset]);

  const category = useWatch({ control, name: "category" });
  const status = useWatch({ control, name: "publicationStatus" });
  const ageRange = useWatch({ control, name: "ageRange" });
  const selectedBenefits = useWatch({ control, name: "benefits" });
  const badge = useWatch({ control, name: "badge" });
  const imageUrl = useWatch({ control, name: "imageUrl" });

  function submitAsPublished() {
    void handleSubmit((values) => {
      onSave({ ...values, publicationStatus: "PUBLISHED" });
      onOpenChange(false);
    })();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-0 sm:max-w-3xl lg:max-w-4xl">
        <DialogHeader className="border-b bg-slate-50 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3 pr-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
              <PackagePlus aria-hidden="true" className="size-5" />
            </span>
            <div>
              <DialogTitle className="text-xl">
                {product ? "Edit product" : "Add new product"}
              </DialogTitle>
              <DialogDescription className="mt-1">
                {product
                  ? "Update catalogue, pricing, stock, and publication details."
                  : "Create a product record ready for the ChildrenBooks catalogue."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form
          id="product-form"
          className="grid gap-3.5 px-5 pb-2 sm:grid-cols-2 sm:px-6 lg:grid-cols-3"
          onSubmit={handleSubmit((values) => {
            onSave(values);
            onOpenChange(false);
          })}
        >
          <div className="space-y-2 sm:col-span-2 lg:col-span-2">
            <Label htmlFor="product-name">Product name</Label>
            <Input
              id="product-name"
              autoFocus
              placeholder="e.g. Nigerian Wildlife Puzzle"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
            {errors.name ? <p className="text-xs text-destructive">{errors.name.message}</p> : null}
          </div>

          <div className="space-y-2 sm:col-span-2 lg:col-span-2">
            <Label htmlFor="product-description">Description</Label>
            <Textarea
              id="product-description"
              rows={3}
              placeholder="Describe what the product includes and how children can use it."
              aria-invalid={Boolean(errors.description)}
              {...register("description")}
            />
            {errors.description ? (
              <p className="text-xs text-destructive">{errors.description.message}</p>
            ) : null}
          </div>

          <div className="space-y-3 sm:col-span-2 lg:col-span-3">
            <Label htmlFor="product-image">Product image</Label>
            <div className="grid gap-3 rounded-xl border border-dashed bg-slate-50 p-3 sm:grid-cols-[6rem_1fr] sm:items-center">
              <div className="relative aspect-square max-w-24 overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt="Product preview"
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                ) : (
                  <ImagePlus
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 text-slate-300"
                  />
                )}
              </div>
              <div>
                <Input
                  id="product-image"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="cursor-pointer bg-white"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.addEventListener("load", () => {
                      if (typeof reader.result === "string") {
                        setValue("imageUrl", reader.result, { shouldValidate: true });
                      }
                    });
                    reader.readAsDataURL(file);
                  }}
                />
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  JPG, PNG, or WebP. The production upload service will store the file and save its
                  generated URL in the database.
                </p>
                {errors.imageUrl ? (
                  <p className="mt-1 text-xs text-destructive">{errors.imageUrl.message}</p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-sku">SKU</Label>
            <Input id="product-sku" value={product?.sku ?? generatedSku} readOnly />
            <p className="text-xs text-muted-foreground">
              Generated automatically and kept unique.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-age">Age range</Label>
            <Select
              value={ageRange || null}
              onValueChange={(value) => setValue("ageRange", value ?? "", { shouldValidate: true })}
            >
              <SelectTrigger id="product-age" className="h-8 w-full">
                <SelectValue placeholder="Select age range" />
              </SelectTrigger>
              <SelectContent>
                {ageRanges.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.ageRange ? (
              <p className="text-xs text-destructive">{errors.ageRange.message}</p>
            ) : null}
          </div>

          <fieldset className="space-y-2 sm:col-span-2 lg:col-span-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <legend className="text-sm font-medium">Learning benefits</legend>
              <p className="text-xs text-muted-foreground">
                Select up to 3 benefits ({selectedBenefits.length}/3)
              </p>
            </div>
            <div className="grid gap-2 rounded-xl border bg-slate-50 p-3 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((item) => {
                const checked = selectedBenefits.includes(item);
                const disabled = !checked && selectedBenefits.length >= 3;
                return (
                  <Label
                    key={item}
                    className="min-h-10 cursor-pointer rounded-lg bg-white px-3 py-2 leading-5 ring-1 ring-slate-200 has-aria-checked:ring-primary"
                  >
                    <Checkbox
                      checked={checked}
                      disabled={disabled}
                      onCheckedChange={(nextChecked) => {
                        const nextBenefits = nextChecked
                          ? [...selectedBenefits, item]
                          : selectedBenefits.filter((benefit) => benefit !== item);
                        setValue("benefits", nextBenefits, { shouldValidate: true });
                      }}
                    />
                    <span>{item}</span>
                  </Label>
                );
              })}
            </div>
            {errors.benefits ? (
              <p className="text-xs text-destructive">{errors.benefits.message}</p>
            ) : null}
          </fieldset>

          <div className="space-y-2">
            <Label htmlFor="product-category">Category</Label>
            <Select
              value={category || null}
              onValueChange={(value) => setValue("category", value ?? "", { shouldValidate: true })}
            >
              <SelectTrigger id="product-category" className="h-8 w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category ? (
              <p className="text-xs text-destructive">{errors.category.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-badge">Badge</Label>
            <Select
              value={badge ?? "NONE"}
              onValueChange={(value) =>
                setValue(
                  "badge",
                  value === "NONE" ? null : (value as NonNullable<AdminProductFormValues["badge"]>),
                )
              }
            >
              <SelectTrigger id="product-badge" className="h-8 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="NONE">No badge</SelectItem>
                <SelectItem value="Bestseller">Bestseller</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Sale">Sale</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 sm:col-span-2 lg:col-span-2">
            <Label htmlFor="product-video">Video link (optional)</Label>
            <Input
              id="product-video"
              type="url"
              inputMode="url"
              placeholder="https://youtube.com/watch?v=..."
              aria-invalid={Boolean(errors.videoUrl)}
              {...register("videoUrl")}
            />
            <p className="text-xs text-muted-foreground">
              Add a YouTube, Vimeo, or hosted product-demonstration link.
            </p>
            {errors.videoUrl ? (
              <p className="text-xs text-destructive">{errors.videoUrl.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-price">Price (₦)</Label>
            <Input
              id="product-price"
              type="number"
              min="1"
              inputMode="decimal"
              aria-invalid={Boolean(errors.priceNaira)}
              {...register("priceNaira", { valueAsNumber: true })}
            />
            {errors.priceNaira ? (
              <p className="text-xs text-destructive">{errors.priceNaira.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="product-stock">Stock quantity</Label>
            <Input
              id="product-stock"
              type="number"
              min="0"
              inputMode="numeric"
              aria-invalid={Boolean(errors.stockQuantity)}
              {...register("stockQuantity", { valueAsNumber: true })}
            />
            {errors.stockQuantity ? (
              <p className="text-xs text-destructive">{errors.stockQuantity.message}</p>
            ) : null}
          </div>

          <div className="space-y-2 sm:col-span-2 lg:col-span-1">
            <Label htmlFor="product-status">Publication status</Label>
            <Select
              value={status}
              onValueChange={(value) =>
                setValue(
                  "publicationStatus",
                  (value ?? "DRAFT") as AdminProductFormValues["publicationStatus"],
                )
              }
            >
              <SelectTrigger id="product-status" className="h-8 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DRAFT">Save as draft</SelectItem>
                <SelectItem value="PUBLISHED">Publish to store</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </form>

        <DialogFooter className="mx-0 mb-0 px-5 sm:px-6">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" form="product-form" variant="secondary">
            {product ? "Save changes" : "Save product"}
          </Button>
          <Button type="button" onClick={submitAsPublished}>
            <Send aria-hidden="true" />
            Publish product
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
