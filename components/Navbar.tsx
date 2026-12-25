"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { company, contactHref, navigation } from "@/lib/content";

/** `current` is the href of the page being viewed, as written in `navigation`. */
export function Navbar({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1280px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        toggle.current?.focus();
      }
      if (e.key !== "Tab" || !header.current) return;
      const items = [...header.current.querySelectorAll<HTMLElement>("a, button")].filter((el) => el.offsetParent !== null);
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const bar = "h-0.5 w-5 rounded-full bg-navy transition-transform duration-500 ease-settle";

  return (
    <header ref={header} className="sticky top-2 z-50 px-3 py-2 sm:px-6 lg:px-8">
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="menu-fade fixed inset-0 overflow-y-auto bg-white xl:hidden">
          <div className="shell flex min-h-full flex-col pb-8 pt-32">
            {navigation.map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={item.href === current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="hero-rise flex items-center justify-between border-b border-line py-3 font-display text-2xl font-semibold text-navy transition-colors duration-300 aria-[current]:text-royal"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {item.label}
                {item.href === current && <span aria-hidden className="size-2 rounded-full bg-royal" />}
              </Link>
            ))}
            <Link href={contactHref} onClick={() => setOpen(false)} className="btn btn-royal mt-8">Contact Us</Link>
          </div>
        </nav>
      )}

      <div
        className={`relative mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between gap-6 rounded-full border bg-white/95 px-5 backdrop-blur-md transition-[border-color,box-shadow] duration-300 sm:px-8 lg:px-10 ${
          scrolled ? "border-royal/15 shadow-bar" : "border-line shadow-card"
        }`}
      >
        <Link href="/" onClick={() => setOpen(false)} aria-label={`${company.name}, home`} className="shrink-0">
          <Image src="/logo.png" alt="Sapthagiri" width={1543} height={422} priority sizes="200px" className="h-11 w-auto lg:h-13" />
        </Link>

        <nav aria-label="Main" className="hidden h-full items-center gap-7 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.href === current ? "page" : undefined}
              className="group relative flex h-full items-center whitespace-nowrap text-sm font-semibold text-navy transition-colors duration-300 hover:text-royal aria-[current]:text-royal"
            >
              {item.label}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-2.5 h-0.5 origin-left scale-x-0 rounded-full bg-royal transition-transform duration-500 ease-settle group-hover:scale-x-100 group-aria-[current]:scale-x-100"
              />
            </Link>
          ))}
        </nav>

        <Link href={contactHref} className="btn btn-royal hidden shrink-0 px-6 text-sm xl:inline-flex">Contact Us</Link>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex size-12 flex-col items-center justify-center gap-1.5 rounded-full bg-mist xl:hidden"
        >
          <span className={`${bar} ${open ? "translate-y-1 rotate-45" : ""}`} />
          <span className={`${bar} ${open ? "-translate-y-1 -rotate-45" : ""}`} />
        </button>
      </div>
    </header>
  );
}
