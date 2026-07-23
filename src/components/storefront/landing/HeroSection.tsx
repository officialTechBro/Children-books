import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Leaf,
  Puzzle,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#eef1f5] bg-[radial-gradient(1200px_600px_at_80%_-10%,#eaf0ff_0%,#fafbfc_55%)]">
      <div className="absolute inset-0 -z-10 opacity-25 [background-image:radial-gradient(#4f7df3_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="container-shell grid min-h-[40rem] items-center gap-8 py-12 sm:py-16 lg:min-h-[44rem] lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-20">
        <div className="max-w-2xl">
          <Badge
            data-hero="eyebrow"
            className="mb-5 rounded-full border border-[#eef1f5] bg-white px-3 py-2 text-[#4f7df3] shadow-sm sm:mb-6 sm:px-4"
          >
            <Sparkles data-icon="inline-start" /> Purposeful play for growing minds
          </Badge>
          <h1
            data-hero="title"
            className="text-balance font-heading text-5xl font-semibold leading-[.94] tracking-[-.04em] sm:text-7xl lg:text-[5.5rem]"
          >
            Let their curiosity <span className="text-[#4f7df3]">grow wild.</span>
          </h1>
          <p
            data-hero="copy"
            className="mt-5 max-w-xl text-base leading-7 text-[#64748b] sm:mt-6 sm:text-lg sm:leading-8"
          >
            Thoughtfully chosen books, Montessori materials, puzzles and STEM kits that turn
            everyday play into meaningful discovery.
          </p>
          <div data-hero="actions" className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <AppLink
              appearance="button"
              href="/products"
              className="min-h-12 w-full justify-center rounded-xl bg-[#4f7df3] px-6 text-base text-white shadow-[0_10px_24px_rgba(79,125,243,.28)] hover:bg-[#3a63cc] sm:w-auto sm:px-7"
            >
              Explore the collection <ArrowRight className="ml-1 size-4" />
            </AppLink>
            <AppLink
              appearance="button"
              href="#shop-by-age"
              className="min-h-12 w-full justify-center rounded-xl border border-[#dbe2ec] bg-white px-6 text-base text-[#1e293b] shadow-none hover:bg-[#eaf0ff] sm:w-auto sm:px-7"
            >
              Find their learning stage
            </AppLink>
          </div>
          <div className="mt-9 grid gap-3 text-sm font-bold text-[#475569] sm:flex sm:flex-wrap sm:gap-x-6">
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-5 shrink-0" />
              Safe materials
            </span>
            <span className="flex items-center gap-2">
              <GraduationCap className="size-5 shrink-0" />
              Educator reviewed
            </span>
            <span className="flex items-center gap-2">
              <Truck className="size-5 shrink-0" />
              Delivery updates
            </span>
          </div>
        </div>
        <div
          data-hero-art
          className="relative mx-auto aspect-[4/5] w-full max-w-[30rem] lg:max-w-[32rem]"
          aria-hidden="true"
        >
          <div className="absolute inset-[5%] rotate-3 rounded-[45%_55%_48%_52%/38%_42%_58%_62%] bg-gradient-to-br from-[#4f7df3] to-[#8ed8a8] shadow-2xl" />
          <div className="absolute inset-[12%] -rotate-3 rounded-[2rem] border-4 border-[#1e293b] bg-[#ffd54a] p-5 shadow-[8px_10px_0_#1e293b] sm:rounded-[2.5rem] sm:p-7 sm:shadow-[12px_14px_0_#1e293b]">
            <p className="font-heading text-2xl font-semibold sm:text-3xl">
              Today’s tiny adventure
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4">
              <div className="grid aspect-square place-items-center rounded-3xl bg-white sm:rounded-[2rem]">
                <BookOpen className="size-14 text-[#ff7a59] sm:size-20" strokeWidth={1.4} />
              </div>
              <div className="grid aspect-square place-items-center rounded-3xl bg-[#8ed8a8] sm:rounded-[2rem]">
                <Puzzle className="size-14 sm:size-20" strokeWidth={1.4} />
              </div>
              <div className="col-span-2 rounded-2xl bg-[#1e293b] p-4 text-white sm:rounded-3xl sm:p-5">
                <p className="text-[.65rem] font-black uppercase tracking-[.18em] text-[#ffd54a] sm:text-xs">
                  Play prompt
                </p>
                <p className="mt-2 font-heading text-base sm:text-xl">
                  Can you build a home for every letter?
                </p>
              </div>
            </div>
          </div>
          <div
            data-float="one"
            className="absolute -left-1 top-[18%] grid size-14 -rotate-12 place-items-center rounded-2xl border-4 border-[#1e293b] bg-[#ffd54a] shadow-[4px_5px_0_#1e293b] sm:-left-3 sm:size-20 sm:rounded-3xl sm:shadow-[6px_7px_0_#1e293b]"
          >
            <Leaf className="size-7 sm:size-9" />
          </div>
          <div
            data-float="two"
            className="absolute -right-1 bottom-[15%] grid size-14 rotate-12 place-items-center rounded-full border-4 border-[#1e293b] bg-[#ff7a59] shadow-[4px_5px_0_#1e293b] sm:-right-2 sm:size-20 sm:shadow-[6px_7px_0_#1e293b]"
          >
            <Star className="size-7 fill-[#ffd54a] text-white sm:size-9" />
          </div>
        </div>
      </div>
    </section>
  );
}
