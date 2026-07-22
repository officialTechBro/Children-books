import { CreditCard, Headphones, RotateCcw, ShieldCheck } from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";

const COPYRIGHT_YEAR = 2026;
const assurances = [
  { title: "Secure checkout", detail: "Protected payments", icon: ShieldCheck },
  { title: "30-day returns", detail: "No-hassle returns", icon: RotateCcw },
  { title: "Trusted payments", detail: "Pay securely", icon: CreditCard },
  { title: "Friendly support", detail: "We’re here to help", icon: Headphones },
];

export function StoreFooter() {
  return (
    <footer className="mt-auto border-t bg-white">
      <div className="container-shell grid gap-5 border-b py-7 sm:grid-cols-2 lg:grid-cols-4">
        {assurances.map(({ title, detail, icon: Icon }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border text-primary">
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-bold">{title}</span>
              <span className="block text-xs text-muted-foreground">{detail}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="container-shell grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-heading text-xl font-bold text-primary">Children Books</p>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
            Quality educational books and learning resources that inspire young minds to learn,
            create, and grow every day.
          </p>
        </div>
        <nav aria-label="Shop">
          <p className="font-semibold">Shop</p>
          <div className="mt-3 flex flex-col gap-2">
            <AppLink href="/products" appearance="subtle">
              All products
            </AppLink>
            <AppLink href="/categories/books" appearance="subtle">
              Books
            </AppLink>
            <AppLink href="/products?sort=new" appearance="subtle">
              New arrivals
            </AppLink>
          </div>
        </nav>
        <nav aria-label="Help">
          <p className="font-semibold">Customer support</p>
          <div className="mt-3 flex flex-col gap-2">
            <AppLink href="/contact" appearance="subtle">
              Contact us
            </AppLink>
            <AppLink href="/delivery" appearance="subtle">
              Shipping & delivery
            </AppLink>
            <AppLink href="/returns" appearance="subtle">
              Returns & refunds
            </AppLink>
          </div>
        </nav>
        <nav aria-label="About">
          <p className="font-semibold">About</p>
          <div className="mt-3 flex flex-col gap-2">
            <AppLink href="/about" appearance="subtle">
              Our story
            </AppLink>
            <AppLink href="/reviews" appearance="subtle">
              Reviews
            </AppLink>
            <AppLink href="/bulk-orders" appearance="subtle">
              Schools
            </AppLink>
          </div>
        </nav>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {COPYRIGHT_YEAR} Little Minds Learning Store. All rights reserved.
      </div>
    </footer>
  );
}
