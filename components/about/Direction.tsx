import { direction } from "@/lib/about";

export function Direction() {
  const { vision, mission } = direction;
  return (
    <section id="vision" aria-label="Vision and mission" className="section bg-mist">
      <div className="shell grid gap-4 lg:grid-cols-2 lg:gap-8" data-reveal-group>
        <article className="on-dark rounded-3xl bg-royal p-7 text-white sm:p-12 xl:p-16">
          <h2 className="heading-2 text-white">{vision.title}</h2>
          <p className="mt-8 text-xl font-medium leading-9 lg:mt-12">{vision.lead}</p>
          <p className="mt-8 border-t border-white/30 pt-8 leading-7 text-white/90">{vision.text}</p>
        </article>
        <article className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-12 xl:p-16">
          <h2 className="heading-2">{mission.title}</h2>
          <p className="mt-8 text-xl font-medium leading-9 text-navy lg:mt-12">{mission.lead}</p>
          <p className="mt-8 border-t border-line pt-8 leading-7">{mission.text}</p>
        </article>
      </div>
    </section>
  );
}
