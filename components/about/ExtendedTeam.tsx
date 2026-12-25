import Image from "next/image";
import { Photo } from "@/components/Photo";
import { extendedTeam } from "@/lib/about";

export function ExtendedTeam() {
  return (
    <>
      <section id="team" className="section">
        <div className="shell grid-12 items-center gap-y-10">
          <Photo
            src="/images/live-feed-unit.jpg"
            alt="Hatchery staff at work in the live feed unit"
            sizes="(min-width: 1024px) 49vw, 100vw"
            className="group col-span-12 aspect-[4/3] lg:col-span-6"
            position="50% 10%"
            zoom
            reveal
          />
          <div className="col-span-12 lg:col-span-6 lg:pl-8 xl:pl-12" data-reveal-group>
            <h2 className="heading-2">{extendedTeam.heading}</h2>
            <p className="mt-8 text-xl leading-9 text-navy">{extendedTeam.lead}</p>
            <p className="lead mt-6">{extendedTeam.text}</p>
          </div>
        </div>
      </section>

      <section className="on-dark relative overflow-hidden bg-navy">
        <Image src="/images/post-larvae.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-navy/80" />
        <div className="shell relative py-24 lg:py-36" data-reveal>
          <p className="max-w-6xl font-display text-3xl font-semibold leading-tight text-white text-balance md:text-5xl lg:text-6xl lg:leading-[1.1]">{extendedTeam.closing}</p>
        </div>
      </section>
    </>
  );
}
