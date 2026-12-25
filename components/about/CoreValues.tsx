import { values } from "@/lib/about";

export function CoreValues() {
  return (
    <section id="values" className="section">
      <div className="shell grid-12 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-32" data-reveal>
            <h2 className="heading-2">{values.heading}</h2>
            <p className="lead mt-6 max-w-sm">{values.text}</p>
          </div>
        </div>
        <ul className="col-span-12 border-t border-line lg:col-span-8">
          {values.items.map((v) => (
            <li key={v.title} className="group grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-[2fr_3fr] lg:py-10" data-reveal>
              <h3 className="heading-3 transition-colors duration-300 group-hover:text-royal">{v.title}</h3>
              <p className="leading-7">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
