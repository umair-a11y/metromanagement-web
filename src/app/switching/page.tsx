import { SwitchingPageClient } from "@/components/switching-page-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changing Condo Management Companies | Metro Management",
  description: "Switching property managers is more routine than boards think. See the exact 90-day transition process, costs, and what to check in your current contract.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much notice does our corporation have to give?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[Answer drafted after directors confirm the process.]"
      }
    },
    {
      "@type": "Question",
      "name": "Will owners' pre-authorized payments break during a switch?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[Answer drafted after directors confirm the process.]"
      }
    },
    {
      "@type": "Question",
      "name": "What does a transition cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[Answer drafted after directors confirm the process.]"
      }
    }
  ]
};

export default function Switching() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SwitchingPageClient />
    </>
  );
}
