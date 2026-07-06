import { CommunityPageClient } from "@/components/community-page-client";
import { Building2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "High-Rise Condo Management Toronto | Metro Management",
  description: "Professional management for high-rise and mid-rise condominium corporations in Toronto and the GTA. Licensed managers, live reporting, and vendor oversight.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromanagement.ca/" },
    { "@type": "ListItem", "position": 2, "name": "Communities", "item": "https://metromanagement.ca/communities" },
    { "@type": "ListItem", "position": 3, "name": "High-Rise", "item": "https://metromanagement.ca/communities/high-rise" }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "High-Rise Condominium Management",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  },
  "areaServed": "Greater Toronto Area",
  "description": "Professional management for high-rise and mid-rise condominium corporations in Toronto and the GTA."
};

export default function HighRise() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <CommunityPageClient
        title="High-rise and mid-rise condo management in Toronto and the GTA"
        heroDescription="Vertical communities run on systems: elevators, HVAC, life safety, staff scheduling, amenity bookings, and a service desk that residents actually use. Metro Management brings licensed managers and a modern operations platform to high-rise and mid-rise corporations that want to see how their building is run, not just trust that it is."
        contentTitle="What your corporation gets."
        contentDescription="Managing a vertical community requires rigorous systems and technical oversight. We align our property operations with real engineering schedules and ensure that the day-to-day services are transparently reported, contract by contract, decision by decision."
        bgImage="/images/high_rise_condo.png"
        icon={<Building2 className="h-4 w-4" />}
        features={[
          "A licensed manager responsible for your building.",
          "Preventive maintenance planned around your equipment life cycles.",
          "Staff and contractor oversight with written performance reviews.",
          "Arrears handled early and courteously.",
          "A monthly board pack in plain language.",
          "Budgets prepared with your reserve fund study."
        ]}
      />
    </>
  );
}
