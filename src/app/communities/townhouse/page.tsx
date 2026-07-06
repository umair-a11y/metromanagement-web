import { CommunityPageClient } from "@/components/community-page-client";
import { Home } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Townhouse Condominium Management GTA | Metro Management",
  description: "Management built around townhouse condo corporations: grounds, roofs, reserve planning, and clear board reporting. Serving Mississauga and the GTA.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromanagement.ca/" },
    { "@type": "ListItem", "position": 2, "name": "Communities", "item": "https://metromanagement.ca/communities" },
    { "@type": "ListItem", "position": 3, "name": "Townhouse", "item": "https://metromanagement.ca/communities/townhouse" }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Townhouse Condominium Management",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  },
  "areaServed": "Greater Toronto Area",
  "description": "Management built around townhouse condo corporations: grounds, roofs, reserve planning, and clear board reporting."
};

export default function Townhouse() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <CommunityPageClient
        title="Townhouse condominium management in the GTA"
        heroDescription="Townhouse corporations manage different assets: grounds, roofs, fences, driveways, and water lines instead of elevators and HVAC plants. Costs spread across fewer units, so every contract matters more, and directors live next door to the owners they represent. We plan, contract, and report with those realities in mind."
        contentTitle="What your corporation gets."
        contentDescription="Townhouses have unique structural and logistical needs. Since the owner footprint is closer to the street and landscape, we structure vendor operations to keep visual standards immaculate while maintaining long-term asset reserves."
        bgImage="/images/townhouse_gta.png"
        icon={<Home className="h-4 w-4" />}
        features={[
          "A licensed condominium manager responsible for your community.",
          "Preventive maintenance planned around townhouse assets.",
          "Vendor quotes compared in writing.",
          "Arrears handled early.",
          "A monthly board pack in plain language.",
          "Annual budget prepared with your reserve fund study, not around it."
        ]}
      />
    </>
  );
}
