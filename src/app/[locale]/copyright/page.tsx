import { legalMetadata } from "@/lib/legal-metadata";
import { LegalPage } from "@/components/legal-page";

export default function CopyrightPage() {
  return (
    <LegalPage title="Copyright">
      <p>Aion 2 and all related logos, characters, and media are the property of NCSoft and their respective owners. All trademarks belong to their respective owners.</p>
      <p>This clone is a non-official fan wiki implementation for educational and guide presentation purposes.</p>
      <p>If you own rights to content displayed here and have a concern, please contact the site operator for review.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return legalMetadata("/copyright", locale, "Copyright", "Find copyright ownership details and how to report a rights concern.");
}
