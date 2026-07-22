import { EmptyState } from "@/components/states";
export default function NotFound() {
  return (
    <main className="container-shell py-20">
      <EmptyState
        title="We couldn’t find that page"
        description="The link may have moved, or the item may no longer be available."
        action={{ label: "Return home", href: "/" }}
      />
    </main>
  );
}
