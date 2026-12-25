import { ArrowsClockwiseIcon, ChartLineUpIcon, DnaIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { nationalBenefits } from "@/lib/bmc";

const icons = { import: ArrowsClockwiseIcon, genetics: DnaIcon, biosecurity: ShieldCheckIcon, capacity: ChartLineUpIcon };

export function NationalBenefits() {
  return (
    <section className="section bg-mist">
      <div className="shell grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-32" data-reveal>
            <p aria-hidden className="flex items-center gap-4 font-display text-2xl font-semibold text-royal">
              03<span className="h-px w-16 bg-royal/40" />
            </p>
            <h2 className="heading-2 mt-6">{nationalBenefits.heading}</h2>
          </div>
        </div>
        <ul className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-6" data-reveal-group>
          {nationalBenefits.items.map((b) => {
            const Icon = icons[b.icon];
            return (
              <li key={b.title} className="flex flex-col rounded-3xl border border-line bg-white p-8 transition-colors duration-300 hover:border-royal/50 lg:min-h-80">
                <Icon size={40} weight="light" className="text-royal" aria-hidden />
                <h3 className="heading-4 mt-10 lg:mt-auto">{b.title}</h3>
                <p className="mt-3 leading-7">{b.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
