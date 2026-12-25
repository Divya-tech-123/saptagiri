import { Awards } from "@/components/Awards";
import { Capacity } from "@/components/Capacity";
import { Contact } from "@/components/Contact";
import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { PageShell } from "@/components/PageShell";
import { Welcome } from "@/components/Welcome";

export default function HomePage() {
  return (
    <PageShell current="/">
      <Hero />
      <Awards />
      <Welcome />
      <Capacity />
      <Features />
      <Contact />
    </PageShell>
  );
}
