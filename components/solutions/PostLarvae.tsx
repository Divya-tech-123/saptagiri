import { Photo } from "@/components/Photo";
import { postLarvae } from "@/lib/solutions";

export function PostLarvae() {
  const { heading, text, survival, benefits } = postLarvae;
  return (
    <section id="post-larvae" className="section">
      <div className="shell">
        <div className="grid-12 items-center gap-y-10">
          <Photo
            src="/images/post-larvae.jpg"
            alt="SPF vannamei post-larvae swimming in clear hatchery water"
            sizes="(min-width: 1024px) 41vw, 100vw"
            className="group col-span-12 aspect-[4/3] lg:col-span-5 lg:aspect-square"
            zoom
            reveal
          />
          <div className="col-span-12 lg:col-span-7 lg:pl-10 xl:pl-16" data-reveal-group>
            <h2 className="heading-2">{heading[0]} <span className="whitespace-nowrap">{heading[1]}</span></h2>
            <p className="lead mt-8 max-w-2xl">{text}</p>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6" data-reveal-group>
          <li className="on-dark flex flex-col justify-between rounded-3xl bg-royal p-8 text-white md:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-10">
            <h3 className="heading-3 text-white">{survival.title}</h3>
            <div className="mt-10">
              <p aria-hidden className="font-display text-8xl font-semibold leading-none tracking-tight xl:text-9xl">
                <span data-count={90}>90</span>%+
              </p>
              <p className="lead mt-4 text-white/90">{survival.text}</p>
            </div>
          </li>
          {benefits.map((b) => (
            <li key={b.title} className="rounded-3xl border border-line bg-white p-8 shadow-card transition-colors duration-300 hover:border-royal/50">
              <h3 className="heading-4">{b.title}</h3>
              <p className="mt-3 leading-7">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
