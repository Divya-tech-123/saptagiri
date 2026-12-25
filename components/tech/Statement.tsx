import { Fragment } from "react";
import { techIntro } from "@/lib/technology";

export function Statement() {
  return (
    <section aria-label="Introduction" className="py-20 md:py-28 lg:py-40">
      <div className="shell">
        <p data-words className="max-w-6xl font-display text-3xl font-semibold leading-tight text-navy text-balance md:text-4xl lg:text-5xl lg:leading-[1.15]">
          {techIntro.split(" ").map((word, i) => (
            <Fragment key={i}><span className="whitespace-nowrap">{word}</span>{" "}</Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
