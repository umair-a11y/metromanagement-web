import { RfpForm } from "@/components/rfp-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Proposal | Metro Management",
  description: "Tell us about your condominium corporation in three minutes and get a reply from a licensed manager within one business day. No drip campaigns, one human reply.",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Condominium Management Proposal Request",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  }
};

export default function RequestProposal() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              Request a Proposal
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              Tell us about your community in three minutes. We reply within one business day with a real scope and fee.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background flex-1">
        <div className="container max-w-screen-md mx-auto px-4 sm:px-8">
          <div className="bg-background border border-border shadow-sm rounded-2xl p-6 md:p-10">
            <RfpForm />
          </div>
        </div>
      </section>
    </>
  );
}
