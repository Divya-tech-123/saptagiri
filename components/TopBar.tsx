import { company } from "@/lib/content";

export function TopBar() {
  const link = "whitespace-nowrap py-1 transition-colors duration-300 hover:text-sky";
  return (
    <div id="top" className="on-dark bg-navy text-white">
      <div className="shell flex min-h-10 flex-wrap items-center justify-center gap-x-6 py-1 text-xs font-medium sm:justify-between sm:text-sm">
        <a href={`mailto:${company.email}`} className={link}>{company.email}</a>
        <p>
          <a href={company.phones[0].href} className={link}>{company.phones[0].label}</a>,{" "}
          <a href={company.phones[1].href} className={link}>{company.phones[1].label}</a>
        </p>
      </div>
    </div>
  );
}
