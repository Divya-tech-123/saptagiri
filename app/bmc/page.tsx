import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { PageShell } from "@/components/PageShell";
import { BmcHero } from "@/components/bmc/BmcHero";
import { Facility } from "@/components/bmc/Facility";
import { FinalStatement } from "@/components/bmc/FinalStatement";
import { NationalBenefits } from "@/components/bmc/NationalBenefits";
import { Partnership } from "@/components/bmc/Partnership";
import { Purpose } from "@/components/bmc/Purpose";
import { Vision } from "@/components/bmc/Vision";

export const metadata: Metadata = {
  title: "Broodstock Multiplication Centre (BMC)",
  description:
    "Kona Bay India Pvt. Ltd., a joint venture of Sapthagiri Hatcheries, Hendrix Genetics and Kona Bay, supplying SPF broodstock from Srikakulam, Andhra Pradesh.",
};

export default function BmcPage() {
  return (
    <PageShell current="/bmc">
      <BmcHero />
      <Partnership />
      <Purpose />
      <Facility />
      <NationalBenefits />
      <Vision />
      <FinalStatement />
      <Contact />
    </PageShell>
  );
}
