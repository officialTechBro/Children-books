import { BookOpenCheck, PackageCheck, ShieldCheck, Truck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ShopProduct } from "@/types/shop";

export function ProductLearningDetails({ product }: { product: ShopProduct }) {
  const specifications = [
    ["SKU", product.sku],
    ["Age range", product.age],
    ["Category", product.category],
    ["Availability", product.stock > 0 ? `${product.stock} in stock` : "Out of stock"],
  ] as const;
  return (
    <section aria-labelledby="product-understanding-heading" className="mt-10">
      <h2 id="product-understanding-heading" className="font-heading text-2xl font-semibold">
        Everything you need to choose confidently
      </h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpenCheck className="text-primary" aria-hidden="true" /> Learning objectives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-5 leading-6 text-muted-foreground">
              {product.learningObjectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="text-primary" aria-hidden="true" /> Safety guidance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-7 text-muted-foreground">{product.safetyInformation}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PackageCheck className="text-primary" aria-hidden="true" /> Specifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="divide-y">
              {specifications.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="text-primary" aria-hidden="true" /> Delivery guidance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="leading-7 text-muted-foreground">
              Delivery estimates and the complete cost are shown before payment. School and bulk
              orders may require a tailored delivery schedule.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
