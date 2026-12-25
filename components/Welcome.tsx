import Link from "next/link";
import { aboutHref, welcome } from "@/lib/content";
import { Photo } from "./Photo";

export function Welcome() {
  return (
    <section className="section">
      <div className="shell grid-12 items-center gap-y-12">
        <div className="group col-span-12 lg:col-span-7">
          <Photo
            src="/images/hatchery-tank.jpg"
            alt="Large circular rearing tank inside a Sapthagiri hatchery hall"
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/3] lg:aspect-[8/9] xl:aspect-square"
            position="42% 60%"
            zoom
            reveal
          />
        </div>
        <div className="col-span-12 lg:col-span-5 lg:pl-6 xl:pl-10" data-reveal-group>
          <h2 className="heading-2">{welcome.heading}</h2>
          <p className="mt-8 text-lg leading-8 text-navy">{welcome.lead}</p>
          {welcome.body.map((p) => <p key={p.slice(0, 20)} className="mt-5 leading-7">{p}</p>)}
          <p className="mt-8"><Link href={aboutHref} className="text-link">About Us</Link></p>
        </div>
      </div>
    </section>
  );
}
