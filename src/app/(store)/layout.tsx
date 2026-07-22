import { StoreFooter } from "@/components/storefront/shell/StoreFooter";
import { StoreHeader } from "@/components/storefront/shell/StoreHeader";
export default function StoreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only-focusable fixed left-3 top-3 z-50 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground"
      >
        Skip to main content
      </a>
      <StoreHeader />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <StoreFooter />
    </>
  );
}
