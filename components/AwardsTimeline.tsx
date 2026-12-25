import { awards } from "@/lib/content";

const [first] = awards.years;
const last = awards.years[awards.years.length - 1];

/** From tablet up, years sit at their true distance, so the 2019 to 2022 gap shows. Sits on the ice blue background. */
export function AwardsTimeline() {
  return (
    <div className="relative mt-12 h-28 sm:mt-14 lg:mt-20 lg:h-36">
      <div data-draw className="absolute inset-x-0 top-16 h-px bg-royal/50 lg:top-20" />
      <ol className="absolute inset-x-6 top-0 sm:inset-x-10 lg:inset-x-17" data-reveal-group>
        {awards.years.map((year, i) => (
          <li
            key={year}
            className="absolute left-(--even) flex -translate-x-1/2 flex-col items-center sm:left-(--true)"
            style={{ "--even": `${(i / (awards.years.length - 1)) * 100}%`, "--true": `${((year - first) / (last - first)) * 100}%` } as React.CSSProperties}
          >
            <span className="font-display text-2xl font-semibold leading-10 text-navy sm:text-4xl lg:text-6xl lg:leading-14">{year}</span>
            <span aria-hidden className="mt-[1.125rem] size-3 rounded-full bg-royal ring-4 ring-mist" />
            <span className="mt-4 whitespace-nowrap text-sm max-lg:sr-only">Best Hatchery Award</span>
          </li>
        ))}
      </ol>
      <p aria-hidden className="absolute bottom-0 left-0 text-sm lg:hidden">Best Hatchery Award in each year shown</p>
    </div>
  );
}
