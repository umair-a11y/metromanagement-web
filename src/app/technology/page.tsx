import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MonitorPlay, FileText, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What Your Board Sees | Metro Management Technology",
  description: "Our back office runs on modern software with AI-assisted workflows supervised by licensed managers. See the live view and reports your board gets.",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Condominium Management Technology",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  }
};

export default function Technology() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              What your board sees
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              Most management firms run on inboxes and spreadsheets and ask you to trust the results. Our back office runs on modern software, including AI-assisted workflows that our licensed managers supervise and approve. The point is not the technology. The point is that nothing falls through the cracks and your board can see everything.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-border/50 shadow-sm hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <MonitorPlay className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl">A live view of your community.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Maintenance requests, arrears status, and document access in one place for directors. <span className="text-sm italic block mt-2">[Name platform once stack is locked; VERIFY.]</span>
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl">Reports written for humans.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  The monthly board pack summarizes money, maintenance, and decisions in plain language, with detail attached behind it.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-xl">AI where it helps, people where it matters.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Software drafts, tracks, and reminds. Licensed managers review, decide, and sign. Every owner-facing message is approved by a person.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
