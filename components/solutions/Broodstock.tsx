import { Photo } from "@/components/Photo";
import { broodstock } from "@/lib/solutions";

export function Broodstock() {
  return (
    <section id="broodstock" className="section bg-mist">
      <div className="shell">
        <div className="grid-12 gap-y-6" data-reveal>
          <h2 className="heading-2 col-span-12 lg:col-span-5">{broodstock.heading}</h2>
          <p className="lead col-span-12 lg:col-span-7">{broodstock.lead}</p>
        </div>

        <div className="grid-12 mt-12 gap-y-6 lg:mt-16">
          <figure className="group col-span-12 lg:col-span-8">
            <Photo
              src="/images/bmc-aerial.jpg"
              alt="Aerial view of the broodstock centre, its roofs spelling out Sapthagiri Kona Bay"
              sizes="(min-width: 1024px) 65vw, 100vw"
              className="aspect-[5/3]"
              position="0% 20%"
              zoom
              reveal
            />
            <figcaption className="mt-3 text-sm">The broodstock centre built with Kona Bay and Hendrix Genetics.</figcaption>
          </figure>
          <figure className="group col-span-12 lg:col-span-4 lg:flex lg:flex-col">
            <Photo
              src="/images/diagnostics.jpg"
              alt="Gloved hands drawing a sample from a shrimp"
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="aspect-[4/3] lg:aspect-auto lg:grow"
              position="50% 70%"
              zoom
              reveal
            />
            <figcaption className="mt-3 text-sm">Sampling shrimp for laboratory testing.</figcaption>
          </figure>
        </div>

        <div className="grid-12 mt-12 gap-y-10 lg:mt-16">
          <p className="col-span-12 text-lg leading-8 text-navy lg:col-span-5" data-reveal>{broodstock.process}</p>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7" data-reveal>
            <h3 className="font-sans text-sm font-semibold text-royal">{broodstock.resultLabel}</h3>
            <ul className="mt-3 border-t border-royal/25">
              {broodstock.results.map((r) => (
                <li key={r} className="border-b border-royal/25 py-4 font-display text-2xl font-semibold text-navy lg:text-3xl">{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
