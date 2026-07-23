import { Skeleton } from "@/components/ui/skeleton";

export default function ProductsLoading() {
  return (
    <div className="container-shell py-10" aria-label="Loading products" role="status">
      <Skeleton className="h-10 w-72" />
      <Skeleton className="mt-4 h-6 w-full max-w-xl" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} className="aspect-[4/5] rounded-3xl" />
        ))}
      </div>
    </div>
  );
}
