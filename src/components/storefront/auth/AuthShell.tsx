"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { BookOpen, Check, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import { AppLink } from "@/components/navigation/AppLink";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { AuthMode } from "@/types/auth";

import { AuthForm } from "./AuthForm";

gsap.registerPlugin(useGSAP);

const BENEFITS = [
  "Save favourite learning resources",
  "Track orders and delivery updates",
  "Check out faster on your next visit",
] as const;

interface AuthShellProps {
  mode: AuthMode;
}

export function AuthShell({ mode }: AuthShellProps) {
  const signup = mode === "signup";
  const shellRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-auth-reveal]",
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      });
      return () => motion.revert();
    },
    { scope: shellRef },
  );

  return (
    <div
      ref={shellRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#f8fafc] py-6 sm:py-10 lg:py-14"
    >
      <div className="pointer-events-none absolute -left-20 top-24 size-64 rounded-full bg-[#eaf0ff] blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-12 size-56 rounded-full bg-[#dff6e7] blur-3xl" />
      <div className="container-shell relative grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.04fr] lg:gap-0 lg:overflow-hidden lg:rounded-[2rem] lg:border lg:border-[#e2e8f0] lg:bg-white lg:shadow-[0_28px_70px_rgba(30,41,59,.10)]">
        <aside
          data-auth-reveal
          className="relative hidden min-h-[44rem] overflow-hidden bg-[#1e293b] lg:block"
        >
          <Image
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=84"
            alt="A child enjoying a playful learning activity"
            fill
            priority
            sizes="45vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] via-[#1e293b]/60 to-[#4f7df3]/20" />
          <div className="absolute inset-x-0 bottom-0 p-9 xl:p-12">
            <Badge className="rounded-full bg-[#ffd54a] px-3 py-1.5 text-[#1e293b] hover:bg-[#ffd54a]">
              <Sparkles /> Learning made joyful
            </Badge>
            <h2 className="mt-5 max-w-md font-heading text-4xl font-semibold leading-tight text-white">
              Every curious mind deserves room to grow.
            </h2>
            <p className="mt-4 max-w-md leading-7 text-[#dce3ec]">
              Join families and educators discovering thoughtful books, toys, and hands-on learning
              resources.
            </p>
            <ul className="mt-7 space-y-3">
              {BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-sm font-semibold text-white"
                >
                  <span className="grid size-6 place-items-center rounded-full bg-[#8ed8a8] text-[#174b2b]">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex items-center justify-center sm:p-4 lg:p-12">
          <Card
            data-auth-reveal
            className={`w-full gap-0 border border-[#dce3ec] bg-white p-0 shadow-[0_18px_45px_rgba(30,41,59,.09)] ${signup ? "max-w-xl" : "max-w-md"}`}
          >
            <CardHeader className={`px-5 pt-5 sm:px-8 sm:pt-8 ${signup ? "pb-5 sm:pb-6" : "pb-7"}`}>
              <AppLink
                href="/"
                className={`flex w-fit items-center gap-2 text-[#1e293b] no-underline ${signup ? "mb-5" : "mb-7"}`}
              >
                <span className="grid size-11 -rotate-6 place-items-center rounded-2xl bg-gradient-to-br from-[#4f7df3] to-[#8ed8a8] text-white shadow-md">
                  <Leaf className="size-6" aria-hidden="true" />
                </span>
                <span className="font-heading text-xl font-semibold">ChildrenBooks</span>
              </AppLink>
              <div className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[#4f7df3]">
                {signup ? <BookOpen className="size-4" /> : <ShieldCheck className="size-4" />}
                {signup ? "Create your learning space" : "Welcome back"}
              </div>
              <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1e293b] sm:text-4xl">
                {signup ? "Join ChildrenBooks" : "Log in to your account"}
              </h1>
              <p
                className={`text-[#64748b] ${signup ? "mt-2 text-sm leading-6" : "mt-3 leading-7"}`}
              >
                {signup
                  ? "Save discoveries, follow every order, and make learning easier to return to."
                  : "Continue discovering learning resources chosen for curious young minds."}
              </p>
            </CardHeader>
            <CardContent className="px-5 pb-5 sm:px-8 sm:pb-8">
              <AuthForm mode={mode} />
              <p className={`text-center text-sm text-[#64748b] ${signup ? "mt-5" : "mt-7"}`}>
                {signup ? "Already have an account?" : "New to ChildrenBooks?"}{" "}
                <AppLink
                  href={signup ? "/login" : "/register"}
                  className="font-black text-[#4f7df3] no-underline hover:underline"
                >
                  {signup ? "Log in" : "Create an account"}
                </AppLink>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
