import { legalMetadata } from "@/lib/legal-metadata";
import { LegalPage } from "@/components/legal-page";

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service">
      <p>This site is an independent fan-made guide hub. Content is provided for informational and entertainment purposes only.</p>
      <p>Timer schedules, event details, and game features may change with patches without notice. Always verify in-game or through official channels.</p>
      <p>By using this site, you agree not to misuse it, attempt unauthorized access, or present this fan hub as an official Aion 2 or NCSoft property.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return legalMetadata("/terms-of-service", locale, "Terms of Service", "Read the terms for using this independent fan wiki and its information.");
}
