import Image from "next/image";
import { finalStatement } from "@/lib/bmc";

export function FinalStatement() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy">
      <Image src="/images/bmc-campus.jpg" alt="" fill sizes="160vw" className="origin-[85%_30%] scale-[1.8] object-cover object-[100%_25%]" />
      <div aria-hidden className="absolute inset-0 bg-navy/80" />
      <div className="shell relative py-24 lg:py-40" data-reveal-group>
        <p className="max-w-6xl font-display text-3xl font-semibold leading-tight text-white text-balance md:text-5xl lg:text-6xl lg:leading-[1.1]">
          {finalStatement}
        </p>
        <p className="mt-10 lg:mt-14"><a href="#contact" className="btn btn-white px-10">Contact Us</a></p>
      </div>
    </section>
  );
}
