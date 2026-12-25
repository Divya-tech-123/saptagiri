import Image from "next/image";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr";
import { bmcHero } from "@/lib/bmc";

export function BmcHero() {
  return (
    <section className="on-dark relative flex min-h-[calc(100svh-7.5rem)] flex-col justify-end overflow-hidden bg-navy lg:min-h-[clamp(600px,calc(100svh-7.5rem),800px)]">
      {/* The roofs read "Sapthagiri Kona Bay". Below desktop, this frame's ratio keeps the full name in view. */}
      <div className="absolute inset-x-0 top-0 aspect-[13/16] lg:inset-0 lg:aspect-auto">
        <Image
          src="/images/bmc-campus.jpg"
          alt="The Broodstock Multiplication Centre from above, its roofs spelling out Sapthagiri Kona Bay"
          fill
          priority
          sizes="(min-width: 1024px) 100vw, 165vw"
          quality={85}
          className="hero-zoom object-cover object-[11%_0%] lg:object-[50%_34%]"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy to-navy/0 lg:hidden" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-navy/15" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-3/5 bg-linear-to-t lg:block from-navy via-navy/85 via-50% to-navy/0" />

      <div className="shell relative pb-10 pt-72 lg:pb-14">
        <h1 className="text-reveal text-4xl leading-none tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
          <span>{bmcHero.heading}</span>
        </h1>
        <p className="hero-rise hero-rise-2 mt-3 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-4xl">{bmcHero.subtitle}</p>
        <p className="hero-rise hero-rise-3 mt-8 flex items-start gap-3 border-t border-white/35 pt-6 leading-7 text-white">
          <MapPinIcon size={24} weight="light" className="mt-0.5 shrink-0" aria-hidden />
          {bmcHero.location}
        </p>
      </div>
    </section>
  );
}
