import { CommunityPageClient } from "@/components/community-page-client";
import { Building } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boutique & Low-Rise Condo Management | Metro Management",
  description: "Senior attention for low-rise and boutique condominium corporations. Plain-language reporting, careful budgets, and a licensed manager your board knows by name.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromanagement.ca/" },
    { "@type": "ListItem", "position": 2, "name": "Communities", "item": "https://metromanagement.ca/communities" },
    { "@type": "ListItem", "position": 3, "name": "Low-Rise and Boutique", "item": "https://metromanagement.ca/communities/low-rise-boutique" }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Boutique & Low-Rise Condominium Management",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  },
  "areaServed": "Greater Toronto Area",
  "description": "Senior attention for low-rise and boutique condominium corporations."
};

export default function LowRiseBoutique() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <CommunityPageClient
        title="Low-rise and boutique condo management"
        heroDescription="Smaller corporations often get a large firm's newest manager and slowest queue. We think a 30 unit building deserves the same senior attention as a 300 unit tower, and we built our operations so that it can have it without paying tower prices."
        contentTitle="What your corporation gets."
        contentDescription="Boutique communities require careful financial engineering so that service levels remain premium without bloated budgets. We focus on right-sizing contract metrics to match your specific layout."
        bgImage="/images/boutique_condo.png"
        icon={<Building className="h-4 w-4" />}
        features={[
          "Senior, licensed management.",
          "Right-sized service (no charging you for a concierge program you do not have).",
          "Careful budgets where every line is explained.",
          "Direct access to the people doing the work."
        ]}
      />
    </>
  );
}
