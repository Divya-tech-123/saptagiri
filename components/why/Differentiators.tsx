import Image from "next/image";
import { Photo } from "@/components/Photo";
import { differentiators as d } from "@/lib/why";

function Number({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <span aria-hidden className={`flex items-center gap-4 font-display text-2xl font-semibold ${dark ? "text-white" : "text-royal"}`}>
      {children}
      <span className={`h-px w-16 ${dark ? "bg-white/50" : "bg-royal/40"}`} />
    </span>
  );
}

const figure = "font-display font-semibold leading-none tracking-tight whitespace-nowrap";

export function Differentiators() {
  return (
    <>
      {/* 01: the production figure at full scale */}
      <section className="section">
        <div className="shell">
          <div className="grid-12 items-end gap-y-5" data-reveal>
            <h2 className="heading-2 col-span-12 lg:col-span-7">{d.heading}</h2>
            <p className="lead col-span-12 text-navy lg:col-span-5">{d.subtitle}</p>
          </div>

          <article className="grid-12 mt-12 items-center gap-y-10 border-t border-line pt-12 lg:mt-16 lg:pt-16">
            <div className="col-span-12 lg:col-span-7" data-reveal>
              <Number>{d.scale.number}</Number>
              <h3 className="mt-6">
                <span className="sr-only">{d.scale.title}</span>
                <span aria-hidden className={`${figure} block text-7xl text-royal sm:text-8xl lg:text-9xl`}><span data-count={10}>10</span>+ Billion</span>
                <span aria-hidden className="heading-3 mt-4 block">SPF Post-Larvae Annually</span>
              </h3>
              <p className="lead mt-6 max-w-xl">{d.scale.text}</p>
            </div>
            <Photo src="/images/post-larvae.jpg" alt="Shrimp post-larvae swimming in blue hatchery water" sizes="(min-width: 1024px) 41vw, 100vw" className="group col-span-12 aspect-[4/3] lg:col-span-5 lg:aspect-[5/6]" zoom reveal />
          </article>
        </div>
      </section>

      {/* 02 and 03: image-led, then a statistic over photography */}
      <section className="section bg-mist">
        <div className="shell">
          <article className="grid-12 items-center gap-y-10">
            <Photo src="/images/live-feed-unit.jpg" alt="Staff harvesting polychaete worms in the live feed unit" sizes="(min-width: 1024px) 57vw, 100vw" className="group col-span-12 aspect-[4/3] lg:col-span-7" position="50% 25%" zoom reveal />
            <div className="col-span-12 lg:col-span-5 lg:pl-6 xl:pl-10" data-reveal>
              <Number>{d.liveFeed.number}</Number>
              <h3 className="mt-6 text-3xl leading-tight lg:text-5xl lg:leading-[1.05]">{d.liveFeed.title}</h3>
              <p className="lead mt-6">{d.liveFeed.text}</p>
            </div>
          </article>

          <article className="on-dark relative mt-16 overflow-hidden rounded-3xl bg-navy lg:mt-24">
            <Image src="/images/hatchery-tank.jpg" alt="Large circular tank in a Sapthagiri hatchery hall" fill sizes="(min-width: 1440px) 1344px, 100vw" quality={85} className="object-cover object-[60%_60%]" />
            <div aria-hidden className="absolute inset-0 bg-navy/75 lg:bg-transparent lg:bg-linear-to-r lg:from-navy lg:via-navy/80 lg:to-navy/10" />
            <div className="relative px-6 py-14 text-white sm:p-12 lg:p-20" data-reveal>
              <Number dark>{d.broodstock.number}</Number>
              <h3 className="heading-3 mt-6 text-white">{d.broodstock.title}</h3>
              <p aria-hidden className={`${figure} mt-8 text-7xl sm:text-8xl lg:mt-12 lg:text-9xl`}><span data-count={24000}>24,000</span>+</p>
              <p className="lead mt-6 max-w-md">{d.broodstock.text}</p>
            </div>
          </article>
        </div>
      </section>

      {/* 04 to 08 */}
      <section className="section">
        <div className="shell">
          <div className="grid-12 gap-y-6">
            <article className="group col-span-12 flex flex-col rounded-3xl border border-line bg-white p-2 shadow-card transition-colors duration-300 hover:border-royal/50 lg:col-span-7" data-reveal>
              <Photo src="/images/microscope.jpg" alt="Technician examining a sample under a microscope" sizes="(min-width: 1024px) 57vw, 100vw" className="aspect-[4/3] sm:aspect-[2/1]" radius="rounded-2xl" position="40% 45%" zoom />
              <div className="px-5 pb-8 pt-8 sm:px-8 sm:pb-10">
                <Number>{d.labs.number}</Number>
                <h3 className="heading-3 mt-5">{d.labs.title}</h3>
                <p className="mt-4 max-w-2xl leading-7">{d.labs.text}</p>
              </div>
            </article>
            <article className="on-dark col-span-12 flex flex-col justify-between rounded-3xl bg-royal p-7 text-white sm:p-10 lg:col-span-5 lg:p-12" data-reveal>
              <Number dark>{d.logistics.number}</Number>
              <p aria-hidden className="my-14 lg:my-10">
                <span className={`${figure} block text-7xl sm:text-8xl lg:text-7xl xl:text-8xl`}>24–48</span>
                <span className="heading-3 mt-2 block font-display font-semibold">hours</span>
              </p>
              <div>
                <h3 className="heading-3 text-white">{d.logistics.title}</h3>
                <p className="mt-4 leading-7 text-white/90">{d.logistics.text}</p>
              </div>
            </article>
          </div>

          <article className="grid-12 mt-20 items-center gap-y-10 lg:mt-28">
            <div className="col-span-12 max-lg:order-2 lg:col-span-6 lg:pr-10" data-reveal>
              <Number>{d.experts.number}</Number>
              <h3 className="mt-6">
                <span className="sr-only">{d.experts.title}</span>
                <span aria-hidden className={`${figure} block text-8xl text-royal lg:text-9xl`}><span data-count={150}>150</span>+</span>
                <span aria-hidden className="heading-3 mt-4 block">Aquaculture Experts On Ground</span>
              </h3>
              <p className="lead mt-6">{d.experts.text}</p>
            </div>
            <Photo src="/images/laboratory.jpg" alt="Member of the Sapthagiri team in a branded lab coat, loading samples into a centrifuge" sizes="(min-width: 1024px) 49vw, 100vw" className="group col-span-12 aspect-[4/3] lg:col-span-6" position="100% 50%" zoom reveal />
          </article>

          <div className="mt-20 grid border-t border-line md:grid-cols-2 lg:mt-28" data-reveal-group>
            {[d.traceability, d.zeroAntibiotic].map((item, i) => (
              <article key={item.number} className={`py-10 lg:py-14 ${i === 0 ? "border-b border-line md:border-b-0 md:border-r md:pr-10 lg:pr-16" : "md:pl-10 lg:pl-16"}`}>
                <Number>{item.number}</Number>
                <h3 className="heading-3 mt-6">{item.title}</h3>
                <p className="lead mt-4">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
