import { ServicesPageClient } from "@/components/services-page-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Condominium Management Services | Metro Management",
  description: "Full-service condo management: administration, financial reporting, maintenance, and board support. One fee, no surprise line items. Get a proposal in one business day.",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Full-Service Condominium Management",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  },
  "areaServed": "Greater Toronto Area",
  "description": "Full-service condo management: administration, financial reporting, maintenance, and board support."
};

export default function Services() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <ServicesPageClient />
    </>
  );
}
