import Image from "next/image";
import { whyHero } from "@/lib/why";

export function WhyHero() {
  return (
    <section className="on-dark relative flex min-h-[calc(100svh-7.5rem)] flex-col justify-end overflow-hidden bg-navy lg:min-h-[clamp(600px,calc(100svh-7.5rem),800px)]">
      <Image
        src="/images/hero-2.jpg"
        alt="Sapthagiri hatchery campus on the coast, with the ocean behind it"
        fill
        priority
        sizes="100vw"
        quality={85}
        className="hero-zoom object-cover object-[65%_30%] lg:object-[50%_25%]"
      />
      <div aria-hidden className="absolute inset-0 bg-navy/50 lg:bg-royal/25" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-4/5 bg-linear-to-t from-navy via-navy/75 via-55% to-navy/0" />

      <div className="shell relative pb-12 pt-44 lg:pb-16">
        <h1 className="text-reveal text-5xl leading-none tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
          <span>{whyHero.heading}</span>
        </h1>
        <div className="grid-12 mt-8 gap-y-6 border-t border-white/35 pt-8 lg:mt-10">
          <p className="hero-rise hero-rise-2 col-span-12 text-xl leading-8 text-white lg:col-span-7">
            {whyHero.lead[0]}
            <strong className="mt-3 block font-display text-3xl font-semibold leading-tight lg:text-4xl">{whyHero.lead[1]}</strong>
          </p>
          <p className="hero-rise hero-rise-3 col-span-12 leading-7 text-white/90 lg:col-span-4 lg:col-start-9">{whyHero.text}</p>
        </div>
      </div>
    </section>
  );
}
