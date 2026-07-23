import { Badge } from "@/components/ui/badge";

export function AccessPageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mb-7 max-w-3xl">
      <Badge variant="secondary">{eyebrow}</Badge>
      <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 leading-7 text-muted-foreground">{description}</p>
    </header>
  );
}
