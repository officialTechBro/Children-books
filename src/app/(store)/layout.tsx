import { StoreFooter } from "@/components/storefront/shell/StoreFooter";
import { StoreHeader } from "@/components/storefront/shell/StoreHeader";
import { StorefrontProvider } from "@/components/storefront/state/StorefrontProvider";
import { getMockAuthorizationUser } from "@/server/auth/mock-session";

export default async function StoreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const mockUser = await getMockAuthorizationUser();

  return (
    <StorefrontProvider>
      <a
        href="#main-content"
        className="sr-only-focusable fixed left-3 top-3 z-50 rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground"
      >
        Skip to main content
      </a>
      <StoreHeader
        user={
          mockUser
            ? {
                name: mockUser.name ?? "ChildrenBooks customer",
                email: mockUser.email ?? "",
                canAccessDashboard: mockUser.roles.some(
                  (role) => role === "super-admin" || role === "admin",
                ),
              }
            : null
        }
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <StoreFooter />
    </StorefrontProvider>
  );
}
