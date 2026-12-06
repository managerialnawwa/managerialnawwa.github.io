"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AnimationShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const element = root.current!;
    const media = gsap.matchMedia();

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 960px) and (pointer: fine)",
      },
      (context) => {
        const { motion: enabled, desktop } = context.conditions!;
        if (!enabled) return;

        const intro = gsap.timeline({
          defaults: { duration: 1.0, ease: "power3.out" },
        });

        intro
          .from(".hero-kicker", { y: 16, opacity: 0 }, 0)
          .from(
            ".hero-role, .hero-summary, .hero-actions",
            { y: 20, opacity: 0, stagger: 0.08 },
            0.26,
          )
          .from(
            ".portrait-stage",
            { y: 56, rotation: 2.5, scale: 0.93, opacity: 0, duration: 1.25 },
            0.16,
          );

        if (desktop) {
          gsap.fromTo(
            ".portrait-stage",
            { y: 0, rotation: 0 },
            {
              y: -52,
              rotation: -2,
              ease: "none",
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.65,
              },
            },
          );
        }

        gsap.to(".reading-progress span", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.2,
          },
        });

        gsap.from(".impact-item", {
          y: 28,
          opacity: 0,
          stagger: 0.09,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".impact-grid",
            start: "top 86%",
            once: true,
          },
        });

        gsap.fromTo(
          ".manifesto-words > span",
          { color: "#768a7d" },
          {
            color: "#ffffff",
            stagger: 0.07,
            ease: "none",
            scrollTrigger: {
              trigger: ".manifesto-copy",
              start: "top 92%",
              end: "center 55%",
              scrub: 0.25,
            },
          },
        );

        gsap.from(".pillar-ribbon-track", {
          xPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: ".pillar-ribbon",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.25,
          },
        });

        const reveals = element.querySelectorAll<HTMLElement>(
          ".section-heading, .academic-feature, .ledger-item, .other-role-card, .expertise-card, .experience-card, .contact-studio",
        );
        reveals.forEach((target) => {
          gsap.from(target, {
            y: desktop ? 34 : 18,
            opacity: 0.4,
            ease: "none",
            scrollTrigger: {
              trigger: target,
              start: "top 94%",
              end: "center 66%",
              scrub: 0.2,
              once: true,
              onLeave: (self) => {
                self.animation?.progress(1);
              },
            },
          });
        });
      },
      root,
    );

    const handleFocus = (event: FocusEvent) => {
      const node = event.target as HTMLElement;
      const container = node.closest(
        ".academic-feature, .ledger-item, .contact-studio, .showcase-row",
      );
      if (container) {
        gsap.killTweensOf(container);
        gsap.set(container, { clearProps: "opacity,transform" });
      }
    };
    element.addEventListener("focusin", handleFocus);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    document.fonts.ready.then(refresh);
    const timer = setTimeout(refresh, 300);

    return () => {
      clearTimeout(timer);
      media.revert();
      element.removeEventListener("focusin", handleFocus);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
