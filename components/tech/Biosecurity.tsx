import { FootprintsIcon, IdentificationBadgeIcon, SprayBottleIcon, UsersThreeIcon } from "@phosphor-icons/react/dist/ssr";
import { Photo } from "@/components/Photo";
import { biosecurity } from "@/lib/technology";
import { SectionIntro } from "./SectionIntro";

const icons = { entry: FootprintsIcon, people: UsersThreeIcon, clean: SprayBottleIcon, access: IdentificationBadgeIcon };

export function Biosecurity() {
  return (
    <section id="biosecurity" className="section bg-mist">
      <div className="shell grid-12 items-center gap-y-10">
        <Photo
          src="/images/biosecurity-entry.jpg"
          alt="Staff shower room with a hand wash basin and a foot bath at the door"
          sizes="(min-width: 1024px) 57vw, 100vw"
          className="group col-span-12 aspect-[8/5] lg:col-span-7"
          position="50% 100%"
          zoom
          reveal
        />
        <div className="col-span-12 lg:col-span-5 lg:pl-6 xl:pl-10">
          <div data-reveal><SectionIntro number="05" heading={biosecurity.heading} text={biosecurity.text} /></div>
          <ul className="mt-8 space-y-3" data-reveal-group>
            {biosecurity.measures.map((m) => {
              const Icon = icons[m.icon];
              return (
                <li key={m.icon} className="flex items-center gap-5 rounded-2xl border border-line bg-white p-5 font-semibold leading-6 text-navy">
                  <Icon size={32} weight="light" className="shrink-0 text-royal" aria-hidden />
                  {m.text}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
