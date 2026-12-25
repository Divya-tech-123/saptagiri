import Image from "next/image";
import { solutionsHero } from "@/lib/solutions";

export function SolutionsHero() {
  return (
    <section className="on-dark relative flex min-h-[calc(100svh-7.5rem)] flex-col justify-end overflow-hidden bg-navy lg:min-h-[clamp(560px,calc(100svh-7.5rem),760px)]">
      <div className="absolute inset-0 md:left-[36%]">
        <Image
          src="/images/broodstock.jpg"
          alt="Adult vannamei shrimp, seen close up"
          fill
          priority
          sizes="(min-width: 768px) 64vw, 100vw"
          quality={85}
          className="hero-zoom object-cover object-[60%_38%] md:object-[50%_46%]"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy via-navy/70 via-45% to-navy/10 md:bg-linear-to-r md:via-navy/30 md:via-35% md:to-navy/0" />
      </div>

      <div className="shell relative pb-8 pt-40 lg:pb-10">
        <h1 className="text-reveal max-w-2xl text-white">
          <span className="text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">{solutionsHero.heading}</span>
        </h1>
        <p className="hero-rise hero-rise-2 mt-6 max-w-md text-xl leading-8 text-white lg:mt-8">
          {solutionsHero.subtitle.map((line) => <span key={line} className="sm:block">{line} </span>)}
        </p>
        <nav aria-label="On this page" className="hero-rise hero-rise-3 mt-10 border-t border-white/35 pt-3 lg:mt-14">
          <ul className="flex flex-wrap gap-x-8 lg:gap-x-12">
            {solutionsHero.index.map((item) => (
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
