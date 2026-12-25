import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { PageShell } from "@/components/PageShell";
import { AboutHero } from "@/components/about/AboutHero";
import { CoreValues } from "@/components/about/CoreValues";
import { Direction } from "@/components/about/Direction";
import { ExtendedTeam } from "@/components/about/ExtendedTeam";
import { Leadership } from "@/components/about/Leadership";
import { Story } from "@/components/about/Story";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story, vision, values and leadership of Sapthagiri Hatcheries, a shrimp hatchery company from Andhra Pradesh, India.",
};

export default function AboutPage() {
  return (
    <PageShell current="/about">
      <AboutHero />
      <Story />
      <Direction />
      <CoreValues />
      <Leadership />
      <ExtendedTeam />
      <Contact />
    </PageShell>
  );
}
