import { features } from "@/lib/content";
import { Photo } from "./Photo";

export function Features() {
  return (
    <section className="section bg-mist">
      <div className="shell">
        <div className="grid-12 items-end gap-y-5" data-reveal>
          <h2 className="heading-2 col-span-12 lg:col-span-6">{features.heading}</h2>
          <p className="lead col-span-12 text-navy lg:col-span-6">{features.subtitle}</p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 xl:grid-cols-3 xl:gap-8" data-reveal-group>
          {features.items.map((f) => (
            <li
              key={f.title}
              className="group rounded-3xl border border-line bg-white p-2 shadow-card transition-colors duration-300 hover:border-royal/50 md:max-xl:last:col-span-2 md:max-xl:last:grid md:max-xl:last:grid-cols-2 md:max-xl:last:items-center"
            >
              <Photo src={f.image} alt={f.alt} position={f.position} sizes="(min-width: 1280px) 31vw, (min-width: 768px) 47vw, 94vw" className="aspect-[3/2]" radius="rounded-2xl" zoom />
              <div className="px-5 pb-7 pt-6">
                <h3 className="heading-4">{f.title}</h3>
                <p className="mt-3 leading-7">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
