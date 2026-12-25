import Image from "next/image";
import Link from "next/link";
import { contactHref } from "@/lib/content";
import { closingCta } from "@/lib/solutions";

export function ClosingCta() {
  return (
    <section className="on-dark relative overflow-hidden bg-royal text-white">
      <Image src="/images/hatchery-tank.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_65%]" />
      <div aria-hidden className="absolute inset-0 bg-royal/85" />
      <div className="shell grid-12 relative items-end gap-y-10 py-20 lg:py-32" data-reveal>
        <div className="col-span-12 lg:col-span-8">
          <h2 className="heading-2 text-white">
            {closingCta.heading.map((line) => <span key={line} className="block">{line} </span>)}
          </h2>
          <p className="lead mt-6 max-w-2xl">{closingCta.text}</p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
          <Link href={contactHref} className="btn btn-white px-10">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}
