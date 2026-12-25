import { Photo } from "@/components/Photo";
import { story } from "@/lib/about";

export function Story() {
  return (
    <section id="story" className="section">
      <div className="shell">
        <div className="grid-12 items-center gap-y-10">
          <div className="col-span-12 max-lg:order-2 lg:col-span-7 lg:pr-10 xl:pr-16" data-reveal-group>
            <h2 className="heading-2">{story.heading}</h2>
            <p className="mt-8 text-xl leading-9 text-navy">{story.lead}</p>
            <p className="lead mt-6">{story.text}</p>
          </div>
          <Photo
            src="/images/hero-3.jpg"
            alt="Sapthagiri hatchery campus by the sea, with the company name on the building"
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="group col-span-12 aspect-[4/3] lg:col-span-5 lg:aspect-[4/5]"
            position="70% 50%"
            zoom
            reveal
          />
        </div>
        <div className="grid-12 mt-14 items-end gap-y-6 border-t border-line pt-10 lg:mt-20 lg:pt-14" data-reveal>
          <p className="col-span-12 font-display text-4xl font-semibold leading-none tracking-tight text-royal text-balance md:text-5xl lg:col-span-7 lg:text-6xl">{story.statement}</p>
          <p className="lead col-span-12 lg:col-span-5">{story.statementText}</p>
        </div>
      </div>
    </section>
  );
}
