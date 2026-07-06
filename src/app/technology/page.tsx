import { TechnologyPageClient } from "@/components/technology-page-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What Your Board Sees | Metro Management Technology",
  description: "Our back office runs on modern software with AI-assisted workflows supervised by licensed managers. See the live view and reports your board gets.",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Condominium Management Technology",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  }
};

export default function Technology() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <TechnologyPageClient />
    </>
  );
}
