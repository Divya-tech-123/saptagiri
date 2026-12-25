import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { PageShell } from "@/components/PageShell";
import { BrandStatement } from "@/components/why/BrandStatement";
import { Certifications } from "@/components/why/Certifications";
import { Differentiators } from "@/components/why/Differentiators";
import { WhyHero } from "@/components/why/WhyHero";

export const metadata: Metadata = {
  title: "Why Sapthagiri",
  description:
    "10+ billion SPF post-larvae annually, in-house diagnostics, zero-antibiotic production and CAA, MPEDA and BAP recognition: why growers choose Sapthagiri.",
};

export default function WhySapthagiriPage() {
  return (
    <PageShell current="/why-sapthagiri">
      <WhyHero />
      <Differentiators />
      <Certifications />
      <BrandStatement />
      <Contact />
    </PageShell>
  );
}
