import { AboutPageClient } from "@/components/about-page-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Metro Management | Mississauga Condo Management",
  description: "Metro Management is a Mississauga based, CMRAO licensed condominium management firm serving the GTA. Meet the licensed managers behind your community.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromanagement.ca/" },
    { "@type": "ListItem", "position": 2, "name": "About", "item": "https://metromanagement.ca/about" }
  ]
};

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <AboutPageClient />
    </>
  );
}
