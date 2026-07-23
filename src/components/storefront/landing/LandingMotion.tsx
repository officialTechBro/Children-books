"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import type { ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface LandingMotionProps {
  children: ReactNode;
}

export function LandingMotion({ children }: LandingMotionProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        {
          allowMotion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 64rem)",
        },
        (context) => {
          const { allowMotion, desktop } = context.conditions ?? {};
          const revealTargets = gsap.utils.toArray<HTMLElement>("[data-reveal]");

          if (!allowMotion) {
            gsap.set(["[data-hero]", revealTargets], { autoAlpha: 1, clearProps: "transform" });
            return;
          }

          gsap
            .timeline({ defaults: { duration: 0.75, ease: "power3.out" } })
            .from("[data-hero='eyebrow']", { autoAlpha: 0, y: 18 })
            .from("[data-hero='title']", { autoAlpha: 0, y: 34 }, "-=0.5")
            .from("[data-hero='copy']", { autoAlpha: 0, y: 20 }, "-=0.45")
            .from("[data-hero='actions']", { autoAlpha: 0, y: 16 }, "-=0.4")
            .from("[data-hero-art]", { autoAlpha: 0, scale: 0.92, rotation: 2 }, "-=0.65");

          ScrollTrigger.batch(revealTargets, {
            start: "top 86%",
            once: true,
            onEnter: (elements) =>
              gsap.fromTo(
                elements,
                { autoAlpha: 0, y: 28 },
                { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.08, ease: "power2.out" },
              ),
          });

          if (desktop) {
            gsap.to("[data-float='one']", {
              y: -18,
              rotation: -3,
              repeat: -1,
              yoyo: true,
              duration: 3.2,
              ease: "sine.inOut",
            });
            gsap.to("[data-float='two']", {
              y: 14,
              rotation: 4,
              repeat: -1,
              yoyo: true,
              duration: 3.8,
              ease: "sine.inOut",
            });
          }
        },
        scope,
      );

      return () => media.revert();
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
