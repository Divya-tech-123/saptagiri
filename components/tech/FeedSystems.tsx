import { Photo } from "@/components/Photo";
import { feed } from "@/lib/technology";
import { SectionIntro } from "./SectionIntro";

export function FeedSystems() {
  return (
    <section id="live-feed" className="section">
      <div className="shell grid-12 items-center gap-y-10">
        <div className="col-span-12 max-lg:order-2 lg:col-span-6 lg:pr-6">
          <div className="max-w-xl" data-reveal><SectionIntro number="04" heading={feed.heading} text={feed.text} /></div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2" data-reveal-group>
            {feed.specs.map((s) => (
              <li key={s.title} className="flex flex-col sm:min-h-40 justify-between rounded-3xl border border-line p-6 transition-colors duration-300 hover:border-royal/50 hover:bg-mist">
                <h3 className="heading-4">{s.title}</h3>
                <p className="mt-4">{s.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <Photo
          src="/images/photobioreactor.jpg"
          alt="Photobioreactor for algae cultivation under violet light"
          sizes="(min-width: 1024px) 49vw, 100vw"
          className="group col-span-12 aspect-[4/3] lg:col-span-6 lg:aspect-[4/5]"
          position="80% 50%"
          zoom
          reveal
        />
      </div>
    </section>
  );
}
