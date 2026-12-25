import Image from "next/image";
import { aboutHero } from "@/lib/about";
import { company } from "@/lib/content";

export function AboutHero() {
  return (
    <section className="on-dark relative flex min-h-[calc(100svh-7.5rem)] flex-col justify-end overflow-hidden bg-navy lg:min-h-[clamp(560px,calc(100svh-7.5rem),760px)]">
      <Image
        src="/images/farm-aerial.jpg"
        alt="Aerial view of Sapthagiri shrimp ponds beside a tree-lined river"
        fill
        priority
        sizes="100vw"
        quality={85}
        className="hero-zoom object-cover object-[35%_45%]"
      />
      <div aria-hidden className="absolute inset-0 bg-navy/20" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-navy via-navy/70 via-50% to-navy/0" />

      <div className="shell relative pb-8 pt-40 lg:pb-10">
        <h1 className="text-reveal text-5xl leading-none tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
          <span>{aboutHero.heading}</span>
        </h1>
        <p className="hero-rise hero-rise-2 mt-4 text-xl leading-8 text-white">{company.tagline}</p>
        <nav aria-label="On this page" className="hero-rise hero-rise-3 mt-10 border-t border-white/35 pt-3 lg:mt-12">
          <ul className="flex flex-wrap gap-x-8 lg:gap-x-12">
            {aboutHero.index.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-3 font-semibold text-white underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-300 hover:decoration-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
