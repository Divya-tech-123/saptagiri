import { Photo } from "@/components/Photo";
import { purpose } from "@/lib/bmc";

export function Purpose() {
  return (
    <section className="section bg-mist">
      <div className="shell grid-12 items-center gap-y-10">
        <Photo
          src="/images/broodstock.jpg"
          alt="Adult vannamei shrimp of broodstock size held beside the shore"
          sizes="(min-width: 1024px) 49vw, 100vw"
          className="group col-span-12 aspect-[4/3] lg:col-span-6 lg:aspect-square"
          position="50% 45%"
          zoom
          reveal
        />
        <div className="col-span-12 lg:col-span-6 lg:pl-10 xl:pl-16" data-reveal-group>
          <p aria-hidden className="flex items-center gap-4 font-display text-2xl font-semibold text-royal">
            01<span className="h-px w-16 bg-royal/40" />
          </p>
          <h2 className="heading-2 mt-6">{purpose.heading}</h2>
          <p className="lead mt-8">{purpose.history}</p>
          <p className="mt-8 border-t border-royal/25 pt-8 text-xl font-medium leading-9 text-navy">{purpose.answer}</p>
        </div>
      </div>
    </section>
  );
}
