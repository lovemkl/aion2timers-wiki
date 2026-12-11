import { legalMetadata } from "@/lib/legal-metadata";
import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>Aion 2 Timers Wiki is an independent fan-built hub covering every timer and tool in NCSoft's Aion 2 — the spacetime rift timer, world boss timer, event schedules, skill calculator and build planner.</p>
      <p>From rift spawn windows to daily and weekly resets, this tracker exists for the players whose efficiency runs on the game's clocks. Not affiliated with NCSoft.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return legalMetadata("/about", locale, "About", "Learn about this independent fan wiki, its purpose and editorial approach.");
}
