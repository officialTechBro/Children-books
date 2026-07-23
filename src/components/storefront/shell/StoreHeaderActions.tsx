"use client";

import { LogOut, Search, UserRound } from "lucide-react";
import { signOut } from "next-auth/react";

import { AppLink } from "@/components/navigation/AppLink";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

export interface HeaderUser {
  name: string;
  email: string;
}

interface StoreHeaderActionsProps {
  user?: HeaderUser | null;
}

export function StoreHeaderActions({ user = null }: StoreHeaderActionsProps) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <form
        action="/products"
        method="get"
        role="search"
        className="relative hidden w-44 min-w-0 items-center lg:flex xl:w-56"
      >
        <label htmlFor="store-search" className="sr-only">
          Search products
        </label>
        <Input
          id="store-search"
          name="q"
          type="search"
          placeholder="Search products…"
          className="h-11 appearance-none rounded-full border-0 bg-[#f1f4f8] py-2 pl-4 pr-11 text-[#1e293b] shadow-none placeholder:text-[#94a3b8] focus-visible:bg-white focus-visible:ring-[#4f7df3]/20 dark:bg-[#f1f4f8] dark:text-[#1e293b]"
        />
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          className="absolute right-1 min-h-9 min-w-9 cursor-pointer rounded-full text-[#4f7df3] hover:bg-[#eaf0ff]"
          aria-label="Search products"
        >
          <Search />
        </Button>
      </form>
      {user ? <SignedInMenu user={user} /> : <SignedOutActions />}
    </div>
  );
}

function SignedOutActions() {
  return (
    <div className="hidden items-center gap-2 xl:flex">
      <AppLink
        appearance="button"
        href="/login"
        className="min-h-11 rounded-xl border border-[#4f7df3] bg-transparent px-4 text-[#4f7df3] shadow-none hover:bg-[#eaf0ff]"
      >
        Log in
      </AppLink>
      <AppLink
        appearance="button"
        href="/signup"
        className="min-h-11 rounded-xl bg-[#4f7df3] px-4 text-white shadow-none hover:bg-[#3a63cc]"
      >
        Sign up
      </AppLink>
    </div>
  );
}

function SignedInMenu({ user }: { user: HeaderUser }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="min-h-11 min-w-11 cursor-pointer rounded-full"
            aria-label="Open account menu"
          />
        }
      >
        <UserRound />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-72 rounded-2xl border border-[#eef1f5] bg-white p-2 shadow-xl"
      >
        <DropdownMenuLabel className="px-3 py-2">
          <span className="block truncate text-sm font-black text-[#1e293b]">{user.name}</span>
          <span className="mt-1 block truncate text-xs font-normal text-muted-foreground">
            {user.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="min-h-11 cursor-pointer rounded-xl px-3"
          onClick={() => void signOut({ callbackUrl: "/" })}
        >
          <LogOut className="mr-2" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
