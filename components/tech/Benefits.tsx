import { ChartLineUpIcon, ShieldCheckIcon, ShrimpIcon } from "@phosphor-icons/react/dist/ssr";
import { benefits } from "@/lib/technology";

const icons = { shrimp: ShrimpIcon, shield: ShieldCheckIcon, monitor: ChartLineUpIcon };

export function Benefits() {
  return (
    <section className="on-dark section bg-royal">
      <div className="shell">
        <h2 className="heading-2 max-w-3xl text-white" data-reveal>{benefits.heading}</h2>
        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-8" data-reveal-group>
          {benefits.items.map((b) => {
            const Icon = icons[b.icon];
            return (
              <li key={b.title} className="flex flex-col rounded-3xl bg-white p-8 lg:min-h-80 lg:p-10">
                <Icon size={48} weight="light" className="text-royal" aria-hidden />
                <h3 className="heading-3 mt-12 lg:mt-auto">{b.title}</h3>
                <p className="mt-3 text-lg">{b.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
