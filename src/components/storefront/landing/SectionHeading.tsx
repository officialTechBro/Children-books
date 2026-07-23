import { Leaf } from "lucide-react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  copy?: string;
  inverse?: boolean;
}

export function SectionHeading({ eyebrow, title, copy, inverse = false }: SectionHeadingProps) {
  return (
    <div data-reveal className="mb-7 max-w-2xl sm:mb-9">
      <p
        className={`mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] sm:tracking-[0.22em] ${inverse ? "text-[#ffd54a]" : "text-[#4f7df3]"}`}
      >
        <Leaf className="size-4 shrink-0" />
        {eyebrow}
      </p>
      <h2 className="text-balance font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {copy && (
        <p
          className={`mt-4 max-w-xl text-base leading-7 ${inverse ? "text-white/75" : "text-muted-foreground"}`}
        >
          {copy}
        </p>
      )}
    </div>
  );
}
