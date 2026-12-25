import { Photo } from "@/components/Photo";
import { farms } from "@/lib/solutions";

export function Farms() {
  const number = "font-display text-6xl font-semibold leading-none tracking-tight xl:text-7xl";
  return (
    <section id="farms" className="section bg-mist">
      <div className="shell">
        <div className="grid-12 items-end gap-y-6" data-reveal>
          <h2 className="heading-2 col-span-12 lg:col-span-6">{farms.heading}</h2>
          <p className="lead col-span-12 lg:col-span-6">{farms.text}</p>
        </div>

        <div className="grid-12 mt-12 gap-y-6 lg:mt-16">
          <Photo
            src="/images/farm-aerial.jpg"
            alt="Aerial view of Sapthagiri vannamei ponds beside a river"
            sizes="(min-width: 1024px) 65vw, 100vw"
            className="group col-span-12 aspect-[4/3] lg:col-span-8"
            position="30% 60%"
            zoom
            reveal
          />
          <div className="col-span-12 flex flex-col gap-6 sm:flex-row lg:col-span-4 lg:flex-col lg:gap-8">
            <div className="flex flex-1 flex-col justify-center rounded-3xl border border-line bg-white p-8 shadow-card lg:flex-none lg:p-10" data-reveal>
              <p className="font-display text-8xl font-semibold leading-none tracking-tight text-royal xl:text-9xl">
                <span data-count={200}>200</span>+
              </p>
              <p className="mt-2 text-lg text-navy">hectares of in-house farms</p>
            </div>
            <Photo
              src="/images/harvest.jpg"
              alt="Harvested vannamei shrimp in blue crates"
              sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
              className="group aspect-[4/3] sm:flex-1 lg:aspect-auto lg:min-h-0"
              zoom
              reveal
            />
          </div>
        </div>

        <h3 className="mt-12 font-sans text-sm font-semibold text-royal lg:mt-16">{farms.featuresLabel}</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3 lg:gap-8" data-reveal-group>
          {farms.features.map((f) => (
            <li key={f.title} className="rounded-3xl border border-line bg-white p-8 transition-colors duration-300 hover:border-royal/50">
              <h4 className="font-display text-2xl font-semibold leading-8 text-navy">{f.title}</h4>
              <p className="mt-3 leading-7">{f.text}</p>
            </li>
          ))}
          <li className="on-dark grid gap-10 rounded-3xl bg-royal p-8 text-white md:col-span-3 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-12">
            <div className="lg:col-span-4">
              <h4 className="heading-3 font-display font-semibold">{farms.results.title}</h4>
              <p className="mt-3 leading-7 text-white/90">{farms.results.text}</p>
            </div>
            <dl className="grid gap-8 sm:grid-cols-[1.5fr_1fr_1.2fr] lg:col-span-8 lg:pl-6">
              <div className="flex flex-col-reverse justify-end">
                <dt className="mt-3 text-white/90">kg/ha yield (up to)</dt>
                <dd className={number}><span data-count={8200}>8,200</span></dd>
              </div>
              <div className="flex flex-col-reverse justify-end sm:border-l sm:border-white/30 sm:pl-6">
                <dt className="mt-3 text-white/90">survival</dt>
                <dd className={number}><span data-count={90}>90</span>%+</dd>
              </div>
              <div className="flex flex-col-reverse justify-end sm:border-l sm:border-white/30 sm:pl-6">
                <dt className="mt-3 text-white/90">feed conversion ratio (FCR)</dt>
                <dd className={`${number} whitespace-nowrap`}>1.1–1.2</dd>
              </div>
            </dl>
          </li>
        </ul>

        <p className="mt-14 max-w-4xl font-display text-3xl font-semibold leading-tight text-navy text-balance lg:mt-20 lg:text-4xl" data-reveal>
          {farms.closing}
        </p>
      </div>
    </section>
  );
}
