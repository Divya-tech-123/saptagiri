import { Photo } from "@/components/Photo";
import { diagnostics } from "@/lib/technology";
import { SectionIntro } from "./SectionIntro";

export function Diagnostics() {
  return (
    <section id="diagnostics" className="section bg-mist">
      <div className="shell">
        <div className="on-dark grid items-stretch rounded-3xl bg-navy p-2 text-white/90 lg:grid-cols-12">
          <Photo
            src="/images/microscope.jpg"
            alt="Technician examining a sample under a microscope, with the magnified view on a phone screen"
            sizes="(min-width: 1024px) 57vw, 100vw"
            className="group aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[40rem]"
            radius="rounded-2xl"
            position="35% 50%"
            zoom
            reveal
          />
          <div className="flex flex-col justify-center p-5 py-10 sm:p-10 lg:col-span-5 xl:p-14">
            <div data-reveal><SectionIntro number="03" heading={diagnostics.heading} text={diagnostics.text} dark /></div>
            <ul className="mt-8 border-t border-white/25" data-reveal-group>
              {diagnostics.specs.map((s) => (
                <li key={s.title} className="border-b border-white/25 py-4">
                  <strong className="block font-semibold text-white">{s.title}</strong>
                  <span className="mt-1 block">{s.detail}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8" data-reveal>
              <h3 className="font-sans text-sm font-semibold text-white">{diagnostics.detectionLabel}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {diagnostics.pathogens.map((p) => (
                  <li key={p} className="rounded-full border border-white/45 px-4 py-2 text-sm font-semibold text-white">{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
