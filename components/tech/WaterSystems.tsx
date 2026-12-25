import { Photo } from "@/components/Photo";
import { water } from "@/lib/technology";
import { SectionIntro } from "./SectionIntro";

export function WaterSystems() {
  return (
    <section id="water" className="section bg-mist">
      <div className="shell">
        <div className="grid-12 items-center gap-y-10">
          <Photo
            src="/images/water-filtration.jpg"
            alt="Sand, iron removal and activated carbon filters in the hatchery water treatment line"
            sizes="(min-width: 1024px) 57vw, 100vw"
            className="group col-span-12 aspect-[4/3] lg:col-span-7"
            position="55% 100%"
            zoom
            reveal
          />
          <div className="col-span-12 lg:col-span-5 lg:pl-6 xl:pl-10" data-reveal>
            <SectionIntro number="01" heading={water.heading} text={water.text} />
          </div>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:gap-6 xl:grid-cols-4" data-reveal-group>
          {water.specs.map((s) => (
            <li key={s.value} className="rounded-3xl border border-line bg-white p-7 shadow-card transition-colors duration-300 hover:border-royal/50">
              <p aria-hidden className="flex items-baseline gap-2 whitespace-nowrap text-royal">
                <span data-count={s.count} className="font-display text-6xl font-semibold leading-none tracking-tight">{s.value}</span>
                {s.unit && <span className="text-lg font-semibold">{s.unit}</span>}
              </p>
              <p className="mt-6 border-t border-line pt-5 leading-7">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
