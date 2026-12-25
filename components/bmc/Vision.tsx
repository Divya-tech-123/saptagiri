import { Photo } from "@/components/Photo";
import { vision } from "@/lib/bmc";

export function Vision() {
  return (
    <section className="section">
      <div className="shell">
        <div className="on-dark grid rounded-3xl bg-royal p-2 text-white/90 lg:grid-cols-12">
          <div className="p-5 py-10 sm:p-10 lg:col-span-7 lg:p-14 xl:p-16">
            <div data-reveal-group>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-3 font-display text-2xl font-semibold text-white">
                <span aria-hidden>04</span>
                <span aria-hidden className="h-px w-10 bg-white/50 sm:w-16" />
                {vision.label}
              </p>
              <h2 className="heading-2 mt-6 text-white">{vision.heading}</h2>
              <p className="lead mt-8">{vision.text[0]}</p>
              <p className="lead mt-4">{vision.text[1]}</p>
            </div>
            <ul className="mt-6 border-t border-white/30" data-reveal-group>
              {vision.goals.map((goal) => (
                <li key={goal} className="border-b border-white/30 py-5 text-lg font-semibold leading-7 text-white">{goal}</li>
              ))}
            </ul>
            <p className="mt-8 w-fit rounded-full border border-white/50 px-4 py-2 text-sm font-semibold text-white" data-reveal>{vision.status}</p>
          </div>
          <Photo
            src="/images/post-larvae.jpg"
            alt="Shrimp post-larvae swimming in clear hatchery water"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="group aspect-[4/3] max-lg:order-first lg:col-span-5 lg:aspect-auto lg:min-h-full"
            radius="rounded-2xl"
            position="50% 60%"
            zoom
          />
        </div>
      </div>
    </section>
  );
}
