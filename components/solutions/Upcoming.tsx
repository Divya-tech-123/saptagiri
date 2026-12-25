import { Photo } from "@/components/Photo";
import { upcoming, type Plan } from "@/lib/solutions";

function PlanText({ plan, dark = false }: { plan: Plan; dark?: boolean }) {
  const strong = dark ? "text-white" : "text-navy";
  const rule = dark ? "border-white/25" : "border-royal/20";
  return (
    <>
      <p className={`w-fit rounded-full border px-4 py-1.5 text-sm font-semibold ${dark ? "border-white/50 text-white" : "border-royal/40 text-royal"}`}>
        In development
      </p>
      <h3 className={`heading-3 mt-6 ${dark ? "text-white" : ""}`}>{plan.title}</h3>
      <p className="mt-4 leading-7">{plan.intro}</p>
      <ul className={`mt-6 border-t ${rule}`}>
        {plan.items.map((item) => (
          <li key={item.text} className={`border-b py-4 leading-6 ${rule} ${item.title ? "" : `font-semibold ${strong}`}`}>
            {item.title && <strong className={`mb-1 block font-semibold ${strong}`}>{item.title}</strong>}
            {item.text}
          </li>
        ))}
      </ul>
      <p className="mt-6 leading-7">{plan.outro}</p>
    </>
  );
}

export function Upcoming() {
  return (
    <section id="upcoming" className="section">
      <div className="shell">
        <div className="grid-12 items-end gap-y-6" data-reveal>
          <h2 className="heading-2 col-span-12 lg:col-span-6">{upcoming.heading}</h2>
          <p className="lead col-span-12 text-navy lg:col-span-6">{upcoming.status}</p>
        </div>

        <div className="grid-12 mt-12 gap-y-6 lg:mt-16 lg:gap-y-8" data-reveal-group>
          <article className="on-dark col-span-12 rounded-3xl bg-navy p-7 text-white/90 sm:p-10 lg:col-span-7 lg:p-12">
            <PlanText plan={upcoming.processing} dark />
          </article>
          <article className="col-span-12 rounded-3xl bg-mist p-7 sm:p-10 lg:col-span-5 lg:p-12">
            <PlanText plan={upcoming.feed} />
          </article>
          <article className="group col-span-12 grid rounded-3xl border border-line bg-white p-2 shadow-card lg:grid-cols-2">
            <Photo
              src="/images/site-development.jpg"
              alt="Aerial view of a Sapthagiri site under construction"
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="aspect-[4/3] lg:aspect-auto lg:min-h-full"
              radius="rounded-2xl"
              position="55% 40%"
              zoom
            />
            <div className="p-5 pt-8 sm:p-8 lg:p-12">
              <PlanText plan={upcoming.probiotic} />
            </div>
          </article>
        </div>

        <p className="mt-14 max-w-5xl font-display text-3xl font-semibold leading-tight text-navy text-balance lg:mt-20 lg:text-4xl" data-reveal>
          {upcoming.closing}
        </p>
      </div>
    </section>
  );
}
