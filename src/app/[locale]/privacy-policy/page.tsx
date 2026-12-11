import { legalMetadata } from "@/lib/legal-metadata";
import { LegalPage } from "@/components/legal-page";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>This fan hub provides informational guides for Aion 2 timers and tools. We do not request account credentials, game passwords, or private payment information.</p>
      <p>Basic analytics, advertising, and hosting providers may process standard technical information such as device type, browser, approximate region, and visited pages.</p>
      <p>External links may lead to official Aion 2 pages, YouTube, or community tools. Those services are governed by their own privacy policies.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return legalMetadata("/privacy-policy", locale, "Privacy Policy", "Read how this fan wiki handles visitor information and external services.");
}
