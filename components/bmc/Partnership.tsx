import Image from "next/image";
import { partnership } from "@/lib/bmc";

export function Partnership() {
  return (
    <section className="section">
      <div className="shell">
        <div className="rounded-3xl border border-line bg-white px-4 py-6 shadow-card sm:px-10 sm:py-10" data-reveal>
          <Image
            src="/images/bmc-partners.jpg"
            alt="Logos of the three partners: Kona Bay, Hendrix Genetics and Sapthagiri"
            width={1564}
            height={419}
            sizes="(min-width: 1024px) 800px, 90vw"
            className="mx-auto h-auto w-full max-w-4xl"
          />
        </div>
        <div className="grid-12 mt-12 gap-y-6 lg:mt-16">
          <h2 className="heading-2 col-span-12 lg:col-span-5" data-reveal>{partnership.heading}</h2>
          <div className="col-span-12 lg:col-span-7" data-reveal-group>
            <p className="text-xl leading-9 text-navy">{partnership.text[0]}</p>
            <p className="lead mt-6">{partnership.text[1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
