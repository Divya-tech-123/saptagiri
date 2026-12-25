import Image from "next/image";
import { FacebookLogoIcon, InstagramLogoIcon, YoutubeLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { company } from "@/lib/content";

const icons = { Instagram: InstagramLogoIcon, Facebook: FacebookLogoIcon, YouTube: YoutubeLogoIcon };

export function Footer() {
  const link = "py-1 transition-colors duration-300 hover:text-white hover:underline hover:underline-offset-4";
  const title = "font-sans text-sm font-semibold text-white";
  return (
    <footer className="on-dark bg-navy text-white/85">
      <div className="shell grid-12 gap-y-12 pb-8 pt-16 lg:pt-20">
        <div className="col-span-12 lg:col-span-5">
          <Image src="/logo-white.png" alt="Sapthagiri" width={1543} height={422} sizes="240px" className="h-14 w-auto lg:h-16" />
          <p className="mt-8 font-display text-3xl font-semibold text-white">{company.name}</p>
          <p className="mt-2">{company.tagline}</p>
        </div>
        <address className="col-span-12 not-italic sm:col-span-6 lg:col-span-3">
          <h2 className={title}>Address</h2>
          <p className="mt-4 leading-7">{company.address.map((l) => <span key={l} className="block">{l}</span>)}</p>
        </address>
        <div className="col-span-12 sm:col-span-6 lg:col-span-2">
          <h2 className={title}>General Inquiries</h2>
          <p className="mt-4 leading-7">
            <a href={`mailto:${company.email}`} className={link}>{company.email}</a>
            <br />
            <a href={company.phones[0].href} className={link}>{company.phones[0].label}</a>,
            <br />
            <a href={company.phones[1].href} className={link}>{company.phones[1].label}</a>
          </p>
        </div>
        <div className="col-span-12 lg:col-span-2 lg:pl-6">
          <h2 className={title}>Follow Us</h2>
          <ul className="mt-4 flex gap-2">
            {company.social.map((s) => {
              const Icon = icons[s.label as keyof typeof icons];
              return (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex size-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-navy">
                    <Icon size={20} aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="col-span-12 border-t border-white/20 pt-8 text-sm">© 2024 Sapthagiri Hatcheries. All rights reserved.</p>
      </div>
    </footer>
  );
}
