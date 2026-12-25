import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Broodstock } from "@/components/solutions/Broodstock";
import { ClosingCta } from "@/components/solutions/ClosingCta";
import { Farms } from "@/components/solutions/Farms";
import { LiveFeed } from "@/components/solutions/LiveFeed";
import { PostLarvae } from "@/components/solutions/PostLarvae";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { Upcoming } from "@/components/solutions/Upcoming";

export const metadata: Metadata = {
  title: "Products & Solutions",
  description:
    "SPF Litopenaeus vannamei post-larvae, elite broodstock, live feed and vannamei aquaculture farms from Sapthagiri Hatcheries.",
};

export default function SolutionsPage() {
  return (
    <PageShell current="/solutions">
      <SolutionsHero />
      <PostLarvae />
      <Broodstock />
      <LiveFeed />
      <Farms />
      <Upcoming />
      <ClosingCta />
    </PageShell>
  );
}
