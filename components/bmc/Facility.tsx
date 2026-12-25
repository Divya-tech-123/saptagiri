import { DropHalfBottomIcon, LightningIcon, MicroscopeIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { Photo } from "@/components/Photo";
import { SectionIntro } from "@/components/tech/SectionIntro";
import { facility } from "@/lib/bmc";

const icons = { quarantine: ShieldCheckIcon, water: DropHalfBottomIcon, lab: MicroscopeIcon, power: LightningIcon };

function TankCard({ tank, className }: { tank: (typeof facility.tanks)[number]; className: string }) {
  return (
    <article className={`on-dark flex flex-col justify-between rounded-3xl p-8 text-white lg:p-10 ${className}`} data-reveal>
      <div className="flex items-start justify-between gap-6">
        <p aria-hidden className="font-display text-8xl font-semibold leading-none tracking-tight xl:text-9xl">
          <span data-count={tank.count}>{tank.count}</span>
        </p>
        <p className="mt-2 whitespace-nowrap rounded-full border border-white/50 px-4 py-2 text-sm font-semibold">{tank.size}</p>
      </div>
      <div className="mt-12">
        <h3 className="heading-3 text-white"><span className="sr-only">{tank.count} </span>{tank.title}</h3>
        <p className="mt-3 leading-7 text-white/90">{tank.text}</p>
      </div>
    </article>
  );
}

export function Facility() {
  const [growOut, preMaturation] = facility.tanks;
  return (
    <section className="section">
      <div className="shell">
        <div className="max-w-3xl" data-reveal><SectionIntro number="02" heading={facility.heading} text={facility.text} /></div>

        <div className="grid-12 mt-12 gap-y-4 lg:mt-16 lg:gap-y-8">
          <Photo src="/images/hatchery-tank.jpg" alt="Large circular tank in a Sapthagiri hatchery hall" sizes="(min-width: 1024px) 57vw, 100vw" className="group col-span-12 aspect-[4/3] lg:col-span-7" position="50% 60%" zoom reveal />
          <TankCard tank={growOut} className="col-span-12 bg-royal lg:col-span-5" />
          <TankCard tank={preMaturation} className="col-span-12 bg-navy max-lg:order-2 lg:col-span-5" />
          <Photo src="/images/ultrafiltration.jpg" alt="Water filtration racks in a Sapthagiri treatment hall" sizes="(min-width: 1024px) 57vw, 100vw" className="group col-span-12 aspect-[4/3] max-lg:order-1 lg:col-span-7" position="55% 70%" zoom reveal />
        </div>
        <p className="mt-4 text-sm">Photographs show Sapthagiri hatchery facilities.</p>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-8" data-reveal-group>
          {facility.systems.map((s) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.title} className="flex flex-col gap-6 rounded-3xl border border-line p-7 shadow-card transition-colors duration-300 hover:border-royal/50 sm:flex-row lg:p-9">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-mist text-royal">
                  <Icon size={32} weight="light" aria-hidden />
                </span>
                <div>
                  <h3 className="heading-4">{s.title}</h3>
                  <p className="mt-3 leading-7">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
