import {
  BookOpen,
  Heart,
  Menu as MenuIcon,
  RotateCcw,
  Search,
  ShoppingBag,
  Truck,
  UserRound,
} from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const navigation = [
  { href: "/products", label: "Shop" },
  { href: "/categories/books", label: "Books" },
  { href: "/categories/toys", label: "Learning toys" },
  { href: "/products?age=all", label: "Age groups" },
  { href: "/bulk-orders", label: "Schools & bulk orders" },
];

export function StoreHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 shadow-sm backdrop-blur">
      <div className="hidden border-b bg-slate-50 text-xs text-slate-600 md:block">
        <div className="container-shell flex h-9 items-center justify-between">
          <span className="flex items-center gap-2">
            <Truck className="size-3.5 text-orange-500" /> Free shipping on qualifying orders
          </span>
          <span className="flex items-center gap-2">
            <RotateCcw className="size-3.5 text-emerald-600" /> 30-day easy returns
          </span>
          <span className="flex items-center gap-2">
            <Heart className="size-3.5 fill-rose-400 text-rose-400" /> Loved by parents and teachers
          </span>
        </div>
      </div>
      <div className="container-shell flex min-h-16 items-center gap-3">
        <AppLink
          href="/"
          className="flex items-center gap-2 no-underline"
          aria-label="Little Minds Learning Store home"
        >
          <BookOpen aria-hidden="true" />
          <span className="hidden font-bold sm:inline">Children Books</span>
        </AppLink>
        <nav aria-label="Primary" className="ml-6 hidden items-center gap-5 lg:flex">
          {navigation.map((item) => (
            <AppLink key={item.href} href={item.href} appearance="subtle">
              {item.label}
            </AppLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Wishlist">
            <Heart aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Account">
            <UserRound aria-hidden="true" />
          </Button>
          <AppLink
            href="/cart"
            appearance="subtle"
            className="relative inline-flex size-11 items-center justify-center"
            aria-label="Cart, 0 items"
          >
            <ShoppingBag aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 rounded-full bg-primary px-1.5 text-xs text-primary-foreground"
            >
              0
            </span>
          </AppLink>
          <div className="lg:hidden">
            <Drawer swipeDirection="right">
              <DrawerTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
                <MenuIcon aria-hidden="true" />
              </DrawerTrigger>
              <DrawerContent className="inset-y-0 left-auto right-0 mt-0 h-dvh w-[min(24rem,90vw)] rounded-none rounded-l-lg">
                <DrawerHeader>
                  <DrawerTitle>Menu</DrawerTitle>
                </DrawerHeader>
                <nav aria-label="Mobile primary" className="flex flex-col gap-2 px-4">
                  {navigation.map((item) => (
                    <DrawerClose
                      key={item.href}
                      render={
                        <AppLink href={item.href} appearance="subtle" className="min-h-11 py-2" />
                      }
                    >
                      {item.label}
                    </DrawerClose>
                  ))}
                </nav>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </div>
    </header>
  );
}
