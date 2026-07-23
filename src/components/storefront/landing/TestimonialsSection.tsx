import { Quote } from "lucide-react";
import Image from "next/image";

import { Card, CardContent } from "@/components/ui/card";

import { testimonials } from "./landing-data";
import { SectionHeading } from "./SectionHeading";

export function TestimonialsSection() {
  return (
    <section className="border-y border-[#eef1f5] bg-white py-14 sm:py-16 lg:py-20">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Notes from the village"
          title="Trusted at home and in the classroom."
        />
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {testimonials.map(([quote, name, role, image]) => (
            <Card
              data-reveal
              key={name}
              className="border border-[#eef1f5] bg-[#fafbfc] shadow-[0_10px_28px_rgba(30,41,59,.05)]"
            >
              <CardContent className="flex h-full flex-col p-5 sm:p-7">
                <Quote className="size-8 text-[#4f7df3] sm:size-9" />
                <p className="mt-4 flex-1 text-base leading-7 sm:mt-5 sm:text-lg sm:leading-8">
                  “{quote}”
                </p>
                <div className="mt-5 flex items-center gap-3 border-t pt-5 sm:mt-6">
                  <Image
                    src={image}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-black">{name}</p>
                    <p className="text-sm text-muted-foreground">{role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
