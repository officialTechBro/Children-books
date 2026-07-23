import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";

export function FeaturedCollectionSection() {
  return (
    <section className="container-shell py-14 sm:py-16 lg:py-20">
      <div
        data-reveal
        className="grid overflow-hidden rounded-[1.75rem] border border-[#eef1f5] bg-[#eaf0ff] shadow-[0_18px_45px_rgba(30,41,59,.10)] sm:rounded-[2.5rem] lg:grid-cols-2"
      >
        <div className="p-6 sm:p-10 lg:p-12">
          <Badge className="rounded-full bg-white text-[#ff7a59]">Curated collection</Badge>
          <h2 className="mt-5 text-balance font-heading text-3xl font-semibold sm:mt-6 sm:text-4xl lg:text-5xl">
            The Montessori starter shelf.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-[#475569] sm:mt-5 sm:text-lg sm:leading-8">
            Beautiful materials chosen to nurture independence, concentration and a lasting love of
            learning—without overwhelming your space.
          </p>
          <AppLink
            appearance="button"
            href="/products?category=Montessori"
            className="mt-7 min-h-12 w-full justify-center rounded-xl bg-[#1e293b] px-6 text-white sm:mt-8 sm:w-auto"
          >
            Explore Montessori <ArrowRight className="ml-1 size-4" />
          </AppLink>
        </div>
        <div className="relative min-h-72 overflow-hidden bg-[#4f7df3] sm:min-h-80">
          <Image
            src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=84"
            alt="A calm Montessori learning shelf with books and natural materials"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1e293b]/40 via-transparent to-[#ffd54a]/20" />
        </div>
      </div>
    </section>
  );
}
