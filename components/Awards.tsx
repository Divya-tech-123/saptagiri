import { awards } from "@/lib/content";
import { AwardsTimeline } from "./AwardsTimeline";

export function Awards() {
  return (
    <section aria-labelledby="awards-title" className="bg-mist py-16 lg:py-24">
      <div className="shell">
        <div className="grid-12 items-end gap-y-5" data-reveal>
          <h2 id="awards-title" className="heading-2 col-span-12 lg:col-span-6">{awards.heading}</h2>
          <p className="lead col-span-12 lg:col-span-6">{awards.text}</p>
        </div>

        <AwardsTimeline />
      </div>
    </section>
  );
}
