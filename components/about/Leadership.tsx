import { Photo } from "@/components/Photo";
import { leadership } from "@/lib/about";

export function Leadership() {
  const { founder, team } = leadership;
  return (
    <section id="leadership" className="section bg-mist">
      <div className="shell">
        <h2 className="heading-2" data-reveal>{leadership.heading}</h2>

        <article className="group mt-12 grid rounded-3xl border border-line bg-white p-2 shadow-card md:grid-cols-12 lg:mt-16" data-reveal>
          <Photo src={founder.image} alt={`Portrait of ${founder.name}`} sizes="(min-width: 768px) 40vw, 95vw" className="aspect-[4/5] w-full md:col-span-5 md:h-full" radius="rounded-2xl" zoom />
          <div className="flex flex-col justify-center px-5 py-9 sm:p-10 md:col-span-7 lg:p-16">
            <h3 className="text-4xl leading-none tracking-tight lg:text-5xl xl:text-6xl">
              {founder.name} <span className="mt-2 block text-2xl leading-tight tracking-normal text-royal lg:text-3xl">{founder.knownAs}</span>
            </h3>
            <p className="mt-6 text-lg font-semibold text-navy">{founder.role}</p>
            <p className="lead mt-6 border-t border-line pt-6">{founder.text}</p>
          </div>
        </article>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:gap-8 xl:grid-cols-4" data-reveal-group>
          {team.map((person) => (
            <li key={person.name} className="group rounded-3xl border border-line bg-white p-2 shadow-card transition-colors duration-300 hover:border-royal/50">
              <Photo src={person.image} alt={`Portrait of ${person.name}`} sizes="(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 95vw" className="aspect-[4/5]" radius="rounded-2xl" zoom />
              <div className="px-4 pb-6 pt-6">
                <h3 className="heading-4">{person.name}</h3>
                <p className="mt-2 font-semibold leading-6 text-royal xl:min-h-12">{person.role}</p>
                <p className="mt-4 border-t border-line pt-4 leading-7">{person.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
