import { Photo } from "@/components/Photo";
import { hatchery } from "@/lib/technology";
import { SectionIntro } from "./SectionIntro";

export function HatcheryUnits() {
  const { cubicles } = hatchery;
  return (
    <section id="hatchery" className="section">
      <div className="shell grid-12 items-center gap-y-12">
        <div className="col-span-12 max-lg:order-2 lg:col-span-5 lg:pr-6 xl:pr-10">
          <div data-reveal><SectionIntro number="02" heading={hatchery.heading} text={hatchery.text} /></div>
          <ul className="mt-10 border-t border-line" data-reveal-group>
            {hatchery.specs.map((s) => (
              <li key={s.title} className="border-b border-line py-5">
                <strong className="block font-semibold text-navy">{s.title}</strong>
                <span className="mt-1 block">{s.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <Photo
            src="/images/hatchery-tank.jpg"
            alt="Large circular tank in an enclosed, climate-controlled hatchery hall"
            sizes="(min-width: 1024px) 57vw, 100vw"
            className="group aspect-[4/3]"
            position="50% 60%"
            zoom
            reveal
          />
          {/* The key figure sits over the lower edge of the photo. */}
          <div className="on-dark relative mx-4 -mt-14 flex flex-col gap-x-8 gap-y-3 rounded-3xl bg-royal p-7 text-white shadow-bar sm:ml-auto sm:mr-8 sm:w-fit sm:flex-row sm:items-center sm:px-9" data-reveal>
            <p className="font-display text-7xl font-semibold leading-none tracking-tight lg:text-8xl">
              <span data-count={cubicles.count}>{cubicles.count}</span>
            </p>
            <p className="leading-6">
              <strong className="block text-lg font-semibold">{cubicles.title}</strong>
              <span className="text-white/90">{cubicles.detail}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
