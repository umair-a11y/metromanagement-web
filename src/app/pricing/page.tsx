import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Check, ListPlus } from "lucide-react";
import { cn } from "@/lib/utils";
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
        "text": "Ranges vary widely by building type, age, and service level. A 60-unit townhouse corporation will have a very different per-unit cost than a 300-unit high-rise with site staff. We provide an exact written fee for your community within one business day."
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
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              How condo management fees work
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              No condo management firm in the GTA publishes prices, which is exactly why boards cannot tell a fair fee from a padded one. We will not pretend one number fits every community, but we can show you how the number is built.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Coins className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">What drives the fee.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Unit count, asset complexity, staffing, meeting schedule, service level, and the state of the records we inherit. A 60 unit townhouse corporation with clean books is priced very differently from a 300 unit tower with site staff.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Check className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">What is always included.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Management, administration, financial reporting, arrears follow-up, and the board pack. No surprise line items for routine work.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <ListPlus className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">What costs extra, stated up front.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  [DIRECTOR APPROVAL: publish Metro&apos;s real chargeback list; Uriel drafts a standard list on request.]
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="max-w-3xl mx-auto border-t border-border pt-16">
            <h2 className="font-heading text-3xl font-bold mb-8">Frequently asked questions</h2>
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-xl mb-2">What does condo management cost per unit in Ontario?</h3>
                <p className="text-muted-foreground">Ranges vary widely by building type, age, and service level. A 60-unit townhouse corporation will have a very different per-unit cost than a 300-unit high-rise with site staff. We provide an exact written fee for your community within one business day.</p>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Are status certificates included?</h3>
                <p className="text-muted-foreground">Status certificate preparation is typically charged directly to the requesting owner or purchaser at the statutory rate, not to the corporation&apos;s operating budget.</p>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Do you charge for board meetings?</h3>
                <p className="text-muted-foreground">Your management agreement includes a set number of regular board meetings per year. Additional meetings or special owners&apos; meetings may be subject to a stated chargeback.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-24 bg-primary text-primary-foreground text-center">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-white">Get your number.</h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 leading-relaxed">
              Three minutes of details about your community gets you a written fee in one business day.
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
