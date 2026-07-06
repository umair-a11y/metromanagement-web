import { PricingPageClient } from "@/components/pricing-page-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Condo Management Fees Work | Metro Management",
  description: "What drives condominium management fees in Ontario, what is always included, and what costs extra. Get a written fee for your corporation in one business day.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What does condo management cost per unit in Ontario?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ranges vary widely by building type, age, and service level. We provide an exact written fee for your community within one business day."
      }
    },
    {
      "@type": "Question",
      "name": "Are status certificates included?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Status certificate preparation is typically charged directly to the requesting owner or purchaser at the statutory rate, not to the corporation's operating budget."
      }
    },
    {
      "@type": "Question",
      "name": "Do you charge for board meetings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your management agreement includes a set number of regular board meetings per year. Additional meetings or special owners' meetings may be subject to a stated chargeback."
      }
    }
  ]
};

export default function Pricing() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PricingPageClient />
    </>
  );
}
