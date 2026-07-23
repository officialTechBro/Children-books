import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { AppLink } from "@/components/navigation/AppLink";
import { Card, CardContent } from "@/components/ui/card";

import { ageGroups } from "./landing-data";
import { SectionHeading } from "./SectionHeading";

export function AgeSection() {
  return (
    <section
      id="shop-by-age"
      className="border-y border-[#eef1f5] bg-white py-14 text-[#1e293b] sm:py-16 lg:py-20"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow="Follow their rhythm"
          title="Every age has its own kind of magic."
          copy="Developmentally thoughtful picks for each new season of growing, learning and becoming."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ageGroups.map(([age, label, note, Icon, image]) => (
            <AppLink
              data-reveal
              key={age}
              href={`/products?age=${encodeURIComponent(age)}`}
              className="group min-h-11 cursor-pointer no-underline"
            >
              <Card className="relative aspect-[4/5] min-h-80 overflow-hidden border border-[#eef1f5] bg-[#1e293b] p-0 text-white shadow-[0_12px_30px_rgba(30,41,59,.10)] transition-transform duration-200 group-hover:-translate-y-1 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={image}
                  alt={`Child learning through play at the ${age} years stage`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1e293b]/10 via-[#1e293b]/20 to-[#1e293b]/75" />
                <CardContent className="absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="rounded-2xl border border-white/30 bg-[#1e293b]/90 px-4 py-3 shadow-lg backdrop-blur-md">
                      <p className="font-heading text-3xl font-semibold leading-none">{age}</p>
                      <p className="mt-1.5 text-xs font-black uppercase tracking-wider text-[#ffd54a]">
                        years
                      </p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#ffd54a] text-[#1e293b] shadow-lg">
                      <Icon className="size-6" strokeWidth={1.8} />
                    </span>
                  </div>
                  <div className="w-full rounded-2xl border border-white/15 bg-[#1e293b]/94 p-4 shadow-xl backdrop-blur-md">
                    <p className="font-heading text-xl font-semibold">{label}</p>
                    <p className="mt-1 text-sm leading-5 text-white/85">{note}</p>
                    <span className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-black text-[#ffd54a]">
                      Shop this stage <ArrowRight className="size-4" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </AppLink>
          ))}
        </div>
      </div>
    </section>
  );
}
