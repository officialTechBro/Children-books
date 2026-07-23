import { AppLink } from "@/components/navigation/AppLink";
import { Card, CardContent } from "@/components/ui/card";

import { categories } from "./landing-data";
import { SectionHeading } from "./SectionHeading";

export function CategorySection() {
  return (
    <section className="container-shell py-14 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow="Choose an adventure"
        title="A little world of learning, made easy to explore."
        copy="Start with what they love today, then discover where their curiosity can lead next."
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-5">
        {categories.map(([label, Icon, color, iconColor]) => (
          <AppLink
            data-reveal
            key={label}
            href={
              label === "Animals"
                ? "/products?category=Flash%20Cards"
                : `/categories/${label.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`
            }
            className="group min-h-11 cursor-pointer no-underline"
          >
            <Card className="h-full overflow-hidden border border-[#eef1f5] bg-white p-2 shadow-[0_8px_24px_rgba(30,41,59,.06)] transition-[transform,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:shadow-[0_14px_30px_rgba(30,41,59,.11)] sm:p-2.5">
              <CardContent className="p-0 text-center">
                <div
                  className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl sm:rounded-[1.35rem] ${color}`}
                >
                  <span className="absolute -right-5 -top-5 size-16 rounded-full bg-white/35 sm:size-20" />
                  <span className="absolute -bottom-8 -left-4 size-20 rounded-full bg-white/25 sm:size-24" />
                  <Icon
                    className={`relative size-11 drop-shadow-sm sm:size-14 lg:size-16 ${iconColor}`}
                    strokeWidth={1.45}
                  />
                </div>
                <p className="px-1 py-3 text-xs font-black leading-4 text-[#1e293b] sm:text-sm sm:leading-5">
                  {label}
                </p>
              </CardContent>
            </Card>
          </AppLink>
        ))}
      </div>
    </section>
  );
}
