import Image from "next/image";
import { capacity } from "@/lib/content";

export function Capacity() {
  return (
    <section className="on-dark relative overflow-hidden bg-royal text-white">
      <div className="shell grid-12">
        <div className="relative z-10 col-span-12 py-20 lg:col-span-7 lg:py-32" data-reveal>
          <h2 className="text-white">
            <span className="sr-only">10 Billion SPF Post-Larvae Annually</span>
            <span aria-hidden className="block whitespace-nowrap text-7xl leading-none tracking-tight sm:text-8xl xl:text-[10rem]">
              <span data-count={10}>10</span> Billion
            </span>
            <span aria-hidden className="heading-2 mt-4 block">SPF Post-Larvae Annually</span>
          </h2>
          <p className="lead mt-8 max-w-xl text-white/90">{capacity.text}</p>
        </div>
      </div>
      {/* What the number counts: larvae in a rearing tank. */}
      <div data-image-reveal className="relative h-72 overflow-hidden sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[38%] lg:rounded-l-3xl">
        <Image src="/images/post-larvae.jpg" alt="Shrimp post-larvae swimming in blue hatchery water" fill quality={85} sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}
