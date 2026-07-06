import { CommunityPageClient } from "@/components/community-page-client";
import { Store } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commercial & Mixed-Use Condo Management | Metro Management",
  description: "Management for commercial and mixed-use condominium corporations in the GTA: shared facilities, cost allocation, and financial reporting boards can audit.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromanagement.ca/" },
    { "@type": "ListItem", "position": 2, "name": "Communities", "item": "https://metromanagement.ca/communities" },
    { "@type": "ListItem", "position": 3, "name": "Commercial and Mixed-Use", "item": "https://metromanagement.ca/communities/commercial-mixed-use" }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Commercial and Mixed-Use Condominium Management",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  },
  "areaServed": "Greater Toronto Area",
  "description": "Management for commercial and mixed-use condominium corporations in the GTA."
};

export default function CommercialMixedUse() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <CommunityPageClient
        title="Commercial and mixed-use condominium management"
        heroDescription="Mixed-use corporations juggle shared facilities agreements, cost allocation between components, and owners with very different interests. The management job is half operations, half bookkeeping diplomacy. We do both in writing."
        contentTitle="What your corporation gets."
        contentDescription="Commercial and mixed-use properties combine diverse stakeholders (retail owners, corporate offices, residential tenants). We maintain clean operational separations and structured financial allocations to satisfy all parties."
        bgImage="/images/commercial_mixed.png"
        icon={<Store className="h-4 w-4" />}
        features={[
          "Shared-facility cost allocation your auditor can follow.",
          "Commercial-grade vendor management.",
          "Clear communication across residential and commercial owners.",
          "Financial reporting built for scrutiny."
        ]}
      />
    </>
  );
}
