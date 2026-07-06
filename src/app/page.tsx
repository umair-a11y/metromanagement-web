import { HomePageClient } from "@/components/home-page-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Condominium Management Company Toronto & GTA | Metro Management",
  description: "Licensed, insured condominium management for high-rise, townhouse, and mixed-use communities across the GTA. See our response standards and sample board report.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromanagement.ca/" }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Condominium Management Services",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  },
  "areaServed": "Greater Toronto Area",
  "description": "Licensed, insured condominium management for high-rise, low-rise, townhouse, and mixed-use communities."
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <HomePageClient />
    </>
  );
}
