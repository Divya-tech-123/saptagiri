"use client";

import Image from "next/image";
import Link from "next/link";
import { PauseIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";
import { hero, productsHref } from "@/lib/content";
import { Photo } from "./Photo";

const INTERVAL = 6000;

export function Hero() {
  const { slides } = hero;
  const [index, setIndex] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [playing, index, slides.length]);

  // Fetch one image ahead instead of all seven on page load.
  useEffect(() => {
    const timer = setTimeout(() => setFurthest((f) => Math.max(f, index + 1)), 1500);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <section aria-label="Introduction" className="on-dark relative flex min-h-[calc(100svh-7.5rem)] flex-col justify-end overflow-hidden bg-navy lg:min-h-[clamp(620px,calc(100svh-7.5rem),860px)]">
      {slides.map((slide, i) =>
        i <= furthest || i === index ? (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            aria-hidden={i !== index}
            fill
            priority={i === 0}
            sizes="100vw"
            quality={85}
            style={{ objectPosition: slide.position }}
            className={`object-cover transition-[opacity,transform] duration-[1800ms] ease-settle ${i === index ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`}
          />
        ) : null,
      )}
      <div aria-hidden className="absolute inset-0 bg-navy/20" />
      <div aria-hidden className="absolute inset-0 max-md:bg-navy/45 md:bg-linear-to-r md:from-navy/90 md:via-navy/60 md:via-50% md:to-navy/0" />

      <div className="shell grid-12 relative items-end pb-8 pt-20 lg:pb-12">
        <div className="col-span-12 lg:col-span-8">
          <h1 className="heading-1 hero-rise text-white">{hero.heading}</h1>
          <div className="hero-rise hero-rise-2 mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10">
            <Link href={productsHref} className="btn btn-white">Explore Products &amp; Solutions</Link>
            <a href="#contact" className="btn btn-ghost">Contact Us</a>
          </div>
        </div>
        <div className="hero-rise hero-rise-3 group col-span-3 col-start-10 hidden lg:block">
          <Photo
            src="/images/broodstock.jpg"
            alt="Adult vannamei shrimp, seen close up"
            sizes="23vw"
            className="aspect-[4/5] border-4 border-white shadow-card"
            position="50% 45%"
            zoom
          />
        </div>

        <div className="col-span-12 mt-8 flex items-center gap-3 lg:mt-10" role="group" aria-label="Background images">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause images" : "Play images"}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-colors duration-300 hover:bg-white/15"
          >
            {playing ? <PauseIcon size={18} weight="fill" aria-hidden /> : <PlayIcon size={18} weight="fill" aria-hidden />}
          </button>
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show image ${i + 1} of ${slides.length}`}
              aria-current={i === index}
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
              className="group flex h-11 max-w-14 flex-1 items-center"
            >
              <span className="h-0.5 w-full rounded-full bg-white/45 transition-colors duration-300 group-hover:bg-white group-aria-[current=true]:h-1 group-aria-[current=true]:bg-white" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
