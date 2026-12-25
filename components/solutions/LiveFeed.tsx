import { Photo } from "@/components/Photo";
import { liveFeed } from "@/lib/solutions";

function List({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`mt-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="border-b border-line py-4 font-semibold leading-6 text-navy last:border-b-0 last:pb-0">{item}</li>
      ))}
    </ul>
  );
}

export function LiveFeed() {
  const { broodstock, larval } = liveFeed;
  const card = "group col-span-12 flex flex-col rounded-3xl border border-line bg-white p-2 shadow-card";
  return (
    <section id="live-feed" className="section">
      <div className="shell">
        <div className="grid-12 items-center gap-y-10">
          <div className="col-span-12 lg:col-span-5 lg:pr-6" data-reveal-group>
            <h2 className="heading-2">{liveFeed.heading}</h2>
            <p className="lead mt-8">{liveFeed.text}</p>
          </div>
          <Photo
            src="/images/polychaetes.jpg"
            alt="SPF polychaete worms harvested from the culture facility"
            sizes="(min-width: 1024px) 57vw, 100vw"
            className="group col-span-12 aspect-[16/9] lg:col-span-7 lg:aspect-[3/2]"
            zoom
            reveal
          />
        </div>

        <div className="grid-12 mt-12 gap-y-6 lg:mt-16" data-reveal-group>
          <article className={`${card} lg:col-span-5`}>
            <Photo src="/images/live-feed-unit.jpg" alt="Staff collecting worms from polychaete culture beds" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[2/1] lg:aspect-auto lg:min-h-64 lg:grow" radius="rounded-2xl" position="50% 15%" zoom />
            <div className="px-6 pb-8 pt-7">
              <h3 className="heading-3">{broodstock.title}</h3>
              <p className="mt-4 text-sm">{broodstock.source}</p>
              <List items={broodstock.items} />
            </div>
          </article>
          <article className={`${card} lg:col-span-7`}>
            <Photo src="/images/photobioreactor.jpg" alt="Photobioreactor growing high-density algae" sizes="(min-width: 1024px) 57vw, 100vw" className="aspect-[2/1] lg:aspect-[14/5]" radius="rounded-2xl" position="50% 45%" zoom />
            <div className="px-6 pb-8 pt-7">
              <h3 className="heading-3">{larval.title}</h3>
              <div className="mt-4 grid gap-x-10 gap-y-8 md:grid-cols-[2fr_3fr]">
                <div>
                  <p className="text-sm">{larval.source}</p>
                  <List items={larval.items} />
                </div>
                <div>
                  <p className="text-sm">{liveFeed.additional}</p>
                  <List items={larval.additionalItems} />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
