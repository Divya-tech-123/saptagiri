"use client";

import { useState } from "react";
import { company } from "@/lib/content";

type Field = { name: string; label: string; type?: string; autoComplete?: string; error?: string; wide?: boolean };

const fields: Field[] = [
  { name: "firstName", label: "First Name", autoComplete: "given-name", error: "Enter your first name." },
  { name: "lastName", label: "Last Name", autoComplete: "family-name" },
  { name: "number", label: "Number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", error: "Enter an email address like name@example.com." },
  { name: "message", label: "Message", error: "Enter your message.", wide: true },
];

const isValid = (f: Field, value: string) =>
  !f.error || (f.name === "email" ? /^\S+@\S+\.\S+$/.test(value.trim()) : value.trim() !== "");

export function Contact() {
  const [invalid, setInvalid] = useState<string[]>([]);
  const [opened, setOpened] = useState(false);

  /**
   * Prepares an email in the visitor's own mail app.
   * To reuse the existing site's form handler, send `data` to it here instead.
   */
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const failed = fields.filter((f) => !isValid(f, data[f.name])).map((f) => f.name);
    setInvalid(failed);
    setOpened(false);
    if (failed.length) {
      (form.elements.namedItem(failed[0]) as HTMLElement).focus();
      return;
    }
    const name = `${data.firstName} ${data.lastName}`.trim();
    const body = `${data.message.trim()}\n\n${[name, data.number, data.email].filter(Boolean).join("\n")}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Website enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <section id="contact" className="section">
      <div className="shell grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-5" data-reveal>
          <h2 className="heading-2">Contact Us</h2>
          <h3 className="mt-10 font-sans text-sm font-semibold">General Inquiries</h3>
          <p className="mt-3 font-display text-3xl font-semibold leading-11 text-navy">
            {company.phones.map((p) => (
              <a key={p.href} href={p.href} className="block w-fit transition-colors duration-300 hover:text-royal">{p.label}</a>
            ))}
          </p>
          <p className="mt-4"><a href={`mailto:${company.email}`} className="text-link break-all">{company.email}</a></p>
          <address className="mt-8 leading-7 not-italic text-navy">
            {company.address.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
        </div>

        <form noValidate onSubmit={onSubmit} data-reveal className="col-span-12 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-10 lg:col-span-7">
          <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
            {fields.map((f) => {
              const bad = invalid.includes(f.name);
              const shared = {
                name: f.name,
                required: Boolean(f.error),
                "aria-invalid": bad,
                "aria-describedby": bad ? `${f.name}-error` : undefined,
                className: "field font-normal",
              };
              return (
                <div key={f.name} className={f.wide ? "sm:col-span-2" : ""}>
                  <label className="text-sm font-semibold text-navy">
                    {f.label}
                    {f.wide ? <textarea rows={5} {...shared} /> : <input type={f.type ?? "text"} autoComplete={f.autoComplete} {...shared} />}
                  </label>
                  {bad && <p id={`${f.name}-error`} className="mt-2 text-sm font-semibold text-red-700">{f.error}</p>}
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button type="submit" className="btn btn-royal shrink-0">Send Message</button>
            <p role="status" className="text-sm">
              {opened && `Your email app should now be open with the message ready to send. If not, write to ${company.email}.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
