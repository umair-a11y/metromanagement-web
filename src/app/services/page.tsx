import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calculator, Wrench, Users } from "lucide-react";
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
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              Full-service condominium management
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              One monthly fee covers management, administration, and financial services. Here is what that actually means.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <Card className="border-border/50 shadow-sm hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">Administration.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Records, notices, meeting packages, minutes support, status certificates on time, insurance renewals tracked, Condominium Act deadlines met.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Calculator className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">Financial management.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Monthly statements your treasurer can read, budget preparation, reserve fund planning support, arrears follow-up that starts early, and a clear audit trail. Corporation funds are held in the corporation&apos;s own accounts. <span className="text-sm italic block mt-2">[VERIFY account language with directors.]</span>
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">Maintenance and vendors.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Requests logged and tracked to closure, competitive quotes in writing, contractor performance reviewed, emergencies answered around the clock. <span className="text-sm italic block mt-2">[VERIFY 24/7 arrangement before claiming.]</span>
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">Board support.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Agenda preparation, action lists after every meeting, plain-language guidance on the Act, and honest advice when the cheap option is the wrong one.
                </p>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>
    </>
  );
}
