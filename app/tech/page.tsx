import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { PageShell } from "@/components/PageShell";
import { Benefits } from "@/components/tech/Benefits";
import { Biosecurity } from "@/components/tech/Biosecurity";
import { Diagnostics } from "@/components/tech/Diagnostics";
import { FeedSystems } from "@/components/tech/FeedSystems";
import { HatcheryUnits } from "@/components/tech/HatcheryUnits";
import { Statement } from "@/components/tech/Statement";
import { TechHero } from "@/components/tech/TechHero";
import { WaterSystems } from "@/components/tech/WaterSystems";

export const metadata: Metadata = {
  title: "Technology & Infrastructure",
  description:
    "Water purification, hatchery units, diagnostic laboratories, live feed infrastructure and biosecurity at Sapthagiri Hatcheries.",
};

export default function TechnologyPage() {
  return (
    <PageShell current="/tech">
      <TechHero />
      <Statement />
      <WaterSystems />
      <HatcheryUnits />
      <Diagnostics />
      <FeedSystems />
      <Biosecurity />
      <Benefits />
      <Contact />
    </PageShell>
  );
}
