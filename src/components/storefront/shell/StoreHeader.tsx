import {
  ArrowRight,
  Baby,
  Blocks,
  BookOpen,
  CircleHelp,
  Heart,
  Leaf,
  Menu,
  School,
  Search,
  Truck,
  X,
} from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";

import { HeaderCommerceActions } from "./HeaderCommerceActions";
import { StoreHeaderActions, type HeaderUser } from "./StoreHeaderActions";

const navigation = [
  ["Shop all", "/products", Blocks, "Browse the full collection"],
  ["Books", "/products?category=Story%20Books", BookOpen, "Stories for every reading stage"],
  ["Learning toys", "/products?category=Educational%20Toys", Heart, "Purposeful play favourites"],
  ["Shop by age", "/products#age-filters", Baby, "Find the right learning stage"],
  ["Schools", "/products?audience=schools", School, "Classroom and bulk orders"],
] as const;

interface StoreHeaderProps {
  user?: HeaderUser | null;
}

export function StoreHeader({ user = null }: StoreHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#eef1f5] bg-white/95 backdrop-blur-xl">
      <div className="bg-gradient-to-r from-[#4f7df3] to-[#6b8ef5] py-2 text-center text-xs font-bold text-white">
        <Truck className="mr-2 inline size-4 text-[#ffd54a]" />
        Free delivery on qualifying orders across Nigeria
      </div>
      <div className="container-shell flex min-h-18 items-center gap-3">
        <AppLink
          href="/"
          className="flex items-center gap-2 no-underline"
          aria-label="ChildrenBooks home"
        >
          <span className="grid size-11 rotate-[-5deg] place-items-center rounded-2xl bg-gradient-to-br from-[#4f7df3] to-[#8ed8a8] shadow-md">
            <Leaf className="size-6 text-white" />
          </span>
          <span className="font-heading text-lg font-semibold leading-none text-[#1e293b] sm:text-xl">
            ChildrenBooks
          </span>
        </AppLink>
        <nav aria-label="Primary" className="ml-7 hidden items-center gap-6 lg:flex">
          {navigation.map(([label, href]) => (
            <AppLink
              key={label}
              href={href}
              appearance="subtle"
              className="text-sm font-black text-[#475569] no-underline hover:text-[#4f7df3]"
            >
              {label}
            </AppLink>
          ))}
        </nav>
        <div className="ml-auto flex min-w-0 items-center gap-0.5">
          <StoreHeaderActions user={user} />
          {user && <HeaderCommerceActions />}
          <Drawer swipeDirection="right">
            <DrawerTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full xl:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu />
            </DrawerTrigger>
            <DrawerContent className="inset-y-2 left-auto right-2 mt-0 h-[calc(100dvh-1rem)] w-[min(24rem,calc(100vw-1rem))] overflow-hidden rounded-[2rem] border border-[#eef1f5] bg-white shadow-2xl">
              <DrawerHeader className="border-b border-[#eef1f5] p-5 pb-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-[#4f7df3] to-[#8ed8a8] text-white">
                      <Leaf className="size-6" />
                    </span>
                    <div>
                      <DrawerTitle className="font-heading text-xl font-semibold text-[#1e293b]">
                        ChildrenBooks
                      </DrawerTitle>
                      <p className="mt-0.5 text-xs text-[#747b76]">Explore, learn and grow</p>
                    </div>
                  </div>
                  <DrawerClose
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        className="min-h-11 min-w-11 cursor-pointer rounded-full bg-[#f1f4f8]"
                        aria-label="Close menu"
                      />
                    }
                  >
                    <X />
                  </DrawerClose>
                </div>
              </DrawerHeader>
              <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
                <form action="/products" method="get" role="search" className="relative mb-6">
                  <label htmlFor="mobile-store-search" className="sr-only">
                    Search products
                  </label>
                  <Input
                    id="mobile-store-search"
                    name="q"
                    type="search"
                    placeholder="What are you looking for?"
                    className="h-13 appearance-none rounded-2xl border-0 bg-[#f1f4f8] py-3 pl-12 pr-4 text-base text-[#1e293b] shadow-none placeholder:text-[#94a3b8] focus-visible:bg-white focus-visible:ring-[#4f7df3]/20 dark:bg-[#f1f4f8] dark:text-[#1e293b]"
                  />
                  <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#4f7df3]" />
                </form>
                <p className="px-2 text-[.68rem] font-black uppercase tracking-[.18em] text-[#8a8f8b]">
                  Discover
                </p>
                <nav className="mt-3 flex flex-col gap-2">
                  {navigation.map(([label, href, Icon, description]) => (
                    <DrawerClose
                      nativeButton={false}
                      key={label}
                      render={
                        <AppLink
                          href={href}
                          className="group flex min-h-16 items-center gap-3 rounded-2xl px-3 py-2.5 text-[#1e293b] no-underline transition-colors hover:bg-[#f1f4f8]"
                        />
                      }
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf0ff] text-[#4f7df3] transition-colors group-hover:bg-[#ffd54a] group-hover:text-[#1e293b]">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-black">{label}</span>
                        <span className="mt-0.5 block truncate text-xs font-normal text-[#747b76]">
                          {description}
                        </span>
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-[#9a9e9b]" />
                    </DrawerClose>
                  ))}
                </nav>
                <AppLink
                  href="/contact"
                  className="mt-5 flex min-h-12 items-center gap-3 rounded-2xl bg-[#eaf0ff] px-4 text-sm font-bold text-[#4f7df3] no-underline"
                >
                  <CircleHelp className="size-5" /> Need help choosing? Talk to us
                </AppLink>
              </div>
              {!user && (
                <DrawerFooter className="border-t border-[#eef1f5] bg-[#fafbfc] p-4">
                  <p className="mb-1 text-center text-xs text-[#747b76]">
                    Save favourites and track every order
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <DrawerClose
                      nativeButton={false}
                      render={
                        <AppLink
                          appearance="button"
                          href="/login"
                          className="min-h-12 rounded-xl border border-[#4f7df3] bg-white text-[#4f7df3]"
                        />
                      }
                    >
                      Log in
                    </DrawerClose>
                    <DrawerClose
                      nativeButton={false}
                      render={
                        <AppLink
                          appearance="button"
                          href="/signup"
                          className="min-h-12 rounded-xl bg-[#4f7df3] text-white"
                        />
                      }
                    >
                      Sign up
                    </DrawerClose>
                  </div>
                </DrawerFooter>
              )}
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
