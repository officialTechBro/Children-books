"use client";

import {
  Archive,
  Boxes,
  ChevronLeft,
  ChevronRight,
  CirclePlus,
  Edit3,
  PackageSearch,
  Search,
  Send,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import { ProductDeleteDialog } from "@/components/admin/products/ProductDeleteDialog";
import { ProductFormDialog } from "@/components/admin/products/ProductFormDialog";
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
import type { AdminProduct, AdminProductFormValues } from "@/types/admin-product";

const PAGE_SIZE = 6;
interface ProductManagerProps {
  initialProducts: readonly AdminProduct[];
}

function buildSku(category: string, id: number) {
  const categoryCode =
    category
      .replaceAll(/[^a-zA-Z]/g, "")
      .slice(0, 4)
      .toUpperCase() || "ITEM";
  return `CB-${categoryCode}-${String(id).padStart(4, "0")}`;
}

export function ProductManager({ initialProducts }: ProductManagerProps) {
  const [products, setProducts] = useState<AdminProduct[]>([...initialProducts]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<AdminProduct | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const categories = useMemo(
    () => [...new Set(initialProducts.map((product) => product.category))].sort(),
    [initialProducts],
  );
  const ageRanges = useMemo(
    () => [...new Set(initialProducts.map((product) => product.ageRange))].sort(),
    [initialProducts],
  );
  const benefits = useMemo(
    () => [...new Set(initialProducts.flatMap((product) => product.benefits))].sort(),
    [initialProducts],
  );
  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter(
      (product) =>
        (status === "ALL" || product.publicationStatus === status) &&
        (!normalizedQuery ||
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.sku.toLowerCase().includes(normalizedQuery) ||
          product.category.toLowerCase().includes(normalizedQuery)),
    );
  }, [products, query, status]);
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const nextId = Math.max(0, ...products.map((product) => product.id)) + 1;
  const generatedSku = buildSku("ITEM", nextId);

  function openCreateDialog() {
    setEditingProduct(null);
    setFormOpen(true);
  }

  function saveProduct(values: AdminProductFormValues) {
    if (editingProduct) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingProduct.id ? { ...product, ...values } : product,
        ),
      );
      setNotice(`${values.name} was updated.`);
      return;
    }

    const id = nextId;
    setProducts((current) => [
      {
        id,
        sku: generatedSku,
        ...values,
      },
      ...current,
    ]);
    setPage(1);
    setNotice(`${values.name} was added as ${values.publicationStatus.toLowerCase()}.`);
  }

  function confirmDelete() {
    if (!deleteProduct) return;
    setProducts((current) => current.filter((product) => product.id !== deleteProduct.id));
    setNotice(`${deleteProduct.name} was deleted.`);
    setDeleteProduct(null);
  }

  function publishProduct(product: AdminProduct) {
    setProducts((current) =>
      current.map((item) =>
        item.id === product.id ? { ...item, publicationStatus: "PUBLISHED" } : item,
      ),
    );
    setNotice(`${product.name} was published to the store.`);
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-3">
            Catalogue management
          </Badge>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Products</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Manage catalogue details, pricing, availability, and publishing status.
          </p>
        </div>
        <Button size="lg" onClick={openCreateDialog}>
          <CirclePlus aria-hidden="true" />
          Add new product
        </Button>
      </section>

      <section aria-label="Product summary" className="grid gap-4 sm:grid-cols-3">
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardContent className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Boxes aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Total products</p>
              <p className="text-xl font-bold">{products.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardContent className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-success/10 text-success">
              <PackageSearch aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Published</p>
              <p className="text-xl font-bold">
                {products.filter((product) => product.publicationStatus === "PUBLISHED").length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm ring-1 ring-slate-200/80">
          <CardContent className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-accent/30 text-amber-700">
              <Archive aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Drafts</p>
              <p className="text-xl font-bold">
                {products.filter((product) => product.publicationStatus === "DRAFT").length}
              </p>
            </div>
          </CardContent>
        </Card>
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
              placeholder="Search products, SKU, or category"
              aria-label="Search products"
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
            <SelectTrigger className="h-10 w-full sm:w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All statuses</SelectItem>
              <SelectItem value="PUBLISHED">Published</SelectItem>
              <SelectItem value="DRAFT">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <CardContent className="px-0">
          <Table>
            <TableHeader className="bg-slate-50/80">
              <TableRow>
                <TableHead className="pl-4">Product</TableHead>
                <TableHead className="hidden xl:table-cell">SKU</TableHead>
                <TableHead className="hidden lg:table-cell">Category</TableHead>
                <TableHead className="hidden md:table-cell">Price</TableHead>
                <TableHead className="hidden lg:table-cell">Stock</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="pr-4 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleProducts.map((product) => (
                <TableRow key={product.id} className="group">
                  <TableCell className="min-w-0 pl-4 sm:min-w-64">
                    <button
                      type="button"
                      className="flex cursor-pointer items-center gap-3 text-left"
                      onClick={() => {
                        setEditingProduct(product);
                        setFormOpen(true);
                      }}
                    >
                      <span className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                        <Image
                          src={product.imageUrl}
                          alt=""
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </span>
                      <span className="line-clamp-2 whitespace-normal font-semibold group-hover:text-primary">
                        {product.name}
                      </span>
                    </button>
                  </TableCell>
                  <TableCell className="hidden font-mono text-xs text-muted-foreground xl:table-cell">
                    {product.sku}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">{product.category}</TableCell>
                  <TableCell className="hidden font-semibold md:table-cell">
                    {formatNaira(product.priceNaira)}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className={product.stockQuantity <= 6 ? "font-semibold text-danger" : ""}>
                      {product.stockQuantity}
                    </span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge
                      variant={product.publicationStatus === "PUBLISHED" ? "secondary" : "outline"}
                      className={
                        product.publicationStatus === "PUBLISHED"
                          ? "bg-success/10 text-success"
                          : undefined
                      }
                    >
                      {product.publicationStatus === "PUBLISHED" ? "Published" : "Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell className="pr-4 text-right">
                    <div className="flex justify-end gap-1">
                      {product.publicationStatus === "DRAFT" ? (
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Publish ${product.name}`}
                          className="text-primary hover:bg-primary/10 hover:text-primary"
                          onClick={() => publishProduct(product)}
                        >
                          <Send />
                        </Button>
                      ) : null}
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Edit ${product.name}`}
                        onClick={() => {
                          setEditingProduct(product);
                          setFormOpen(true);
                        }}
                      >
                        <Edit3 />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${product.name}`}
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setDeleteProduct(product)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {visibleProducts.length === 0 ? (
            <div className="grid min-h-60 place-items-center px-4 text-center">
              <div>
                <PackageSearch aria-hidden="true" className="mx-auto size-9 text-slate-300" />
                <p className="mt-3 font-semibold">No products found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Change the search or status filter and try again.
                </p>
              </div>
            </div>
          ) : null}
        </CardContent>

        <div className="flex flex-col gap-3 border-t px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground">
            Showing {(currentPage - 1) * PAGE_SIZE + (visibleProducts.length ? 1 : 0)}–
            {(currentPage - 1) * PAGE_SIZE + visibleProducts.length} of {filteredProducts.length}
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

      <ProductFormDialog
        open={formOpen}
        product={editingProduct}
        generatedSku={generatedSku}
        categories={categories}
        ageRanges={ageRanges}
        benefits={benefits}
        onOpenChange={setFormOpen}
        onSave={saveProduct}
      />
      <ProductDeleteDialog
        product={deleteProduct}
        open={deleteProduct !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteProduct(null);
        }}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
