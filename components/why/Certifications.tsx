import { AwardsTimeline } from "@/components/AwardsTimeline";
import { awards } from "@/lib/content";
import { certifications as c } from "@/lib/why";

export function Certifications() {
  return (
    <>
      <section className="section bg-grey">
        <div className="shell">
          <div className="grid-12 items-end gap-y-5" data-reveal>
            <h2 className="heading-2 col-span-12 lg:col-span-7">{c.heading}</h2>
            <p className="lead col-span-12 lg:col-span-5">{c.text}</p>
          </div>
          {/* One certificate-like panel, divided between the three bodies */}
          <ul className="mt-12 grid overflow-hidden rounded-3xl border border-line bg-white shadow-card lg:mt-16 lg:grid-cols-3" data-reveal>
            {c.bodies.map((b) => (
              <li key={b.short} className="flex flex-col border-line p-8 transition-colors duration-300 hover:bg-mist max-lg:border-b max-lg:last:border-b-0 lg:border-r lg:p-12 lg:last:border-r-0">
                <h3>
                  <span className="block text-6xl leading-none tracking-tight text-royal lg:text-7xl">{b.short}</span>
                  <span className="mt-6 block font-sans text-lg font-semibold leading-7 text-navy lg:min-h-14">{b.name}</span>
                </h3>
                <p className="mt-4 border-t border-line pt-4 leading-7">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="shell">
          <div className="grid-12 items-center gap-y-6" data-reveal>
            <h3 className="col-span-12 lg:col-span-6">
              <span className="heading-2 block">{awards.heading}</span>
              <span className="heading-3 mt-3 block text-royal">{c.awards.title}</span>
            </h3>
            <p className="lead col-span-12 lg:col-span-6">{c.awards.text}</p>
          </div>
          <AwardsTimeline />
        </div>
      </section>
    </>
  );
}
