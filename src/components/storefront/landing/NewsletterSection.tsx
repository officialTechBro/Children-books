import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  return (
    <section className="container-shell py-14 sm:py-16 lg:py-20">
      <Card
        data-reveal
        className="overflow-hidden border-0 bg-gradient-to-br from-[#4f7df3] to-[#6b8ef5] text-white shadow-[0_20px_45px_rgba(79,125,243,.24)]"
      >
        <CardContent className="grid gap-7 p-6 sm:p-8 lg:grid-cols-[1fr_.9fr] lg:items-center lg:gap-8 lg:p-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#ffd54a] sm:tracking-[.22em]">
              Grow together
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Fresh play ideas, straight to your inbox.
            </h2>
            <p className="mt-4 max-w-xl leading-7">
              Monthly activity prompts, honest product guides and thoughtful encouragement—never
              clutter.
            </p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <Input
              id="newsletter-email"
              type="email"
              placeholder="you@example.com"
              required
              className="min-h-12 rounded-xl border-0 bg-white px-5 text-[#1e293b] dark:bg-white dark:text-[#1e293b]"
            />
            <Button
              type="submit"
              className="min-h-12 cursor-pointer rounded-xl bg-[#1e293b] px-7 text-white"
            >
              Join the village
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
