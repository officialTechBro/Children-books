import { SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function MobileCatalogueFilters({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 lg:hidden">
      <Drawer swipeDirection="right">
        <DrawerTrigger
          render={
            <Button type="button" variant="outline" className="min-h-11 w-full justify-center" />
          }
        >
          <SlidersHorizontal /> Filter products
        </DrawerTrigger>
        <DrawerContent className="inset-y-0 left-auto right-0 mt-0 h-dvh w-[min(22rem,92vw)] rounded-none rounded-l-3xl">
          <DrawerHeader>
            <DrawerTitle>Find the right learning resource</DrawerTitle>
          </DrawerHeader>
          <div className="overflow-y-auto px-4 pb-8">{children}</div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
