import Image from "next/image";
import { techHero } from "@/lib/technology";

export function TechHero() {
  return (
    <section className="on-dark relative flex min-h-[calc(100svh-7.5rem)] flex-col justify-end overflow-hidden bg-navy lg:min-h-[clamp(560px,calc(100svh-7.5rem),760px)]">
      <Image
        src="/images/hero-6.jpg"
        alt="Aerial view of a Sapthagiri hatchery complex, with long rows of enclosed halls"
        fill
        priority
        sizes="100vw"
        quality={85}
        className="hero-zoom object-cover object-[45%_45%]"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy via-navy/55 via-50% to-navy/0" />

      <div className="shell relative pb-8 pt-40 lg:pb-10">
        <h1 className="text-reveal text-4xl leading-none tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
          <span>{techHero.heading}</span>
        </h1>
        <p className="hero-rise hero-rise-2 mt-5 text-xl leading-8 text-white">{techHero.subtitle}</p>
        <nav aria-label="On this page" className="hero-rise hero-rise-3 mt-10 border-t border-white/35 pt-3 lg:mt-12">
          <ul className="flex flex-wrap gap-x-8 lg:gap-x-12">
            {techHero.index.map((item) => (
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
