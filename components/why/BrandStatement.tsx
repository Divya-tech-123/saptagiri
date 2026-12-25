import Image from "next/image";
import { company } from "@/lib/content";
import { closing } from "@/lib/why";

export function BrandStatement() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy">
      <Image src="/images/hero-3.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_10%]" />
      <div aria-hidden className="absolute inset-0 bg-navy/80" />
      <div className="shell relative py-24 lg:py-36" data-reveal-group>
        <p className="max-w-6xl font-display font-semibold text-white text-balance">
          <span className="block text-4xl leading-none tracking-tight sm:text-5xl lg:text-7xl">{closing.statement[0]} </span>
          <span className="mt-6 block text-2xl leading-tight sm:text-3xl lg:mt-8 lg:text-5xl lg:leading-[1.15]">{closing.statement[1]}</span>
        </p>
        <div className="mt-14 flex flex-col gap-6 border-t border-white/35 pt-10 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <Image src="/logo-white.png" alt="Sapthagiri" width={1543} height={422} sizes="300px" className="h-16 w-auto self-start sm:self-auto lg:h-20" />
          <p className="text-lg text-white lg:text-xl">{company.tagline}</p>
        </div>
      </div>
    </section>
  );
}
