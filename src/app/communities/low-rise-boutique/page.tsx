import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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

      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              Low-rise and boutique condo management
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              Smaller corporations often get a large firm&apos;s newest manager and slowest queue. We think a 30 unit building deserves the same senior attention as a 300 unit tower, and we built our operations so that it can have it without paying tower prices.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">What your corporation gets.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Senior, licensed management. Right-sized service (no charging you for a concierge program you do not have). Careful budgets where every line is explained. Direct access to the people doing the work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-24 bg-primary text-primary-foreground text-center">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-white">Get a proposal your board can compare.</h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 leading-relaxed">
              Tell us about your community in three minutes. We reply within one business day with a real scope and fee, not a sales call.
            </p>
            <Link href="/request-a-proposal" className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "text-base font-semibold w-full sm:w-auto")}>
              Request a Proposal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
