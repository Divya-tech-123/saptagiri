"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * All scroll motion in one place, driven by data attributes:
 *   data-reveal        fades up once
 *   data-reveal-group  children fade up in reading order
 *   data-image-reveal  a photo uncovers from the bottom up once
 *   data-words         child words brighten one by one while scrolling past
 *   data-draw          a line draws from left to right once
 *   data-count         counts up to its value once
 * Without JavaScript, or with reduced motion, everything is simply visible.
 */
export function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const rise = { y: 32, opacity: 0, duration: 0.8, ease: "expo.out", clearProps: "all" };

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { ...rise, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, {
          ...rise,
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 84%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((el) => {
        const img = el.querySelector("img");
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0% round 24px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            duration: 1.2,
            ease: "expo.out",
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.07 },
            {
              scale: 1,
              duration: 1.4,
              ease: "expo.out",
              clearProps: "transform",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            },
          );
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((el) => {
        gsap.from(el.children, {
          opacity: 0.3,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: 0.5 },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const format = new Intl.NumberFormat("en-IN");
        const counter = { value: 0 };
        el.textContent = "0";
        gsap.to(counter, {
          value: end,
          duration: 1.6,
          ease: "power3.out",
          onUpdate: () => void (el.textContent = format.format(Math.round(counter.value))),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      return () =>
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => void (el.textContent = Number(el.dataset.count).toLocaleString("en-IN")));
    });

    // Measuring the page interrupts the browser's own jump to a #section, so finish it here.
    const target = document.getElementById(window.location.hash.slice(1));
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ScrollTrigger.refresh();
      target?.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
