import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Condominium Management Company Toronto & GTA | Metro Management",
  description: "Licensed, insured condominium management for high-rise, townhouse, and mixed-use communities across the GTA. See our response standards and sample board report.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromanagement.ca/" }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Condominium Management Services",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  },
  "areaServed": "Greater Toronto Area",
  "description": "Licensed, insured condominium management for high-rise, low-rise, townhouse, and mixed-use communities."
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero Section */}
      <section className="bg-ink text-cream py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary via-ink to-ink pointer-events-none" />
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white leading-tight">
              Condominium management, done in the open.
            </h1>
            <p className="text-lg md:text-xl text-cream/80 mb-10 max-w-2xl leading-relaxed">
              Metro Management is a licensed, insured condominium management firm serving the GTA. High-rise, low-rise, townhouse, and mixed-use communities. Senior managers, a modern back office, and reporting your board can read without a translator.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/request-a-proposal" className={cn(buttonVariants({ size: "lg" }), "text-base font-semibold")}>
                Request a Proposal
              </Link>
              <Link href="/pricing" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "text-base font-semibold bg-transparent text-cream border-cream/20 hover:bg-cream/10 hover:text-white")}>
                See how fees work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-primary/10 border-y border-primary/20 py-4">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-foreground/80 text-center">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Licensed by the CMRAO (Licence #[VERIFY])</span>
            <span className="hidden md:inline">·</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Fidelity and E&O insured</span>
            <span className="hidden md:inline">·</span>
            <span className="flex items-center gap-2">Based in Mississauga, serving the GTA</span>
            <span className="hidden md:inline">·</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Every inquiry answered within one business day</span>
          </div>
        </div>
      </div>

      {/* The Standard Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">What your board should expect from its manager.</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              A reply you do not have to chase. A monthly report that explains where the money went and why. A budget built with your reserve fund study, not around it. Vendors who compete for your work in writing. And a licence number you can look up. This is not a premium tier. It is the standard we hold ourselves to for every community we manage.
            </p>
          </div>
        </div>
      </section>

      {/* Communities Section */}
      <section className="py-20 bg-muted/20 border-y border-border">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <h2 className="font-heading text-3xl font-bold mb-12 text-center">Communities we manage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <Card className="bg-background border-border/50 shadow-sm hover:border-primary/30 transition-colors flex flex-col h-full">
              <CardHeader>
                <CardTitle className="font-heading text-xl">High-rise and mid-rise.</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Elevators, HVAC plants, staff, and amenity operations, managed with the systems a vertical community needs.
                </p>
                <Link href="/communities/high-rise" className="text-primary font-medium hover:underline w-fit">
                  Explore high-rise management &rarr;
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-background border-border/50 shadow-sm hover:border-primary/30 transition-colors flex flex-col h-full">
              <CardHeader>
                <CardTitle className="font-heading text-xl">Townhouse communities.</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Grounds, roofs, driveways, and water lines, where every contract is spread across fewer units and matters more.
                </p>
                <Link href="/communities/townhouse" className="text-primary font-medium hover:underline w-fit">
                  Explore townhouse management &rarr;
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-background border-border/50 shadow-sm hover:border-primary/30 transition-colors flex flex-col h-full">
              <CardHeader>
                <CardTitle className="font-heading text-xl">Low-rise and boutique.</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Smaller corporations deserve senior attention, not the newest manager on the roster.
                </p>
                <Link href="/communities/low-rise-boutique" className="text-primary font-medium hover:underline w-fit">
                  Explore boutique management &rarr;
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-background border-border/50 shadow-sm hover:border-primary/30 transition-colors flex flex-col h-full">
              <CardHeader>
                <CardTitle className="font-heading text-xl">Commercial and mixed-use.</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Shared facilities and cost allocation handled with financial reporting your auditor will like.
                </p>
                <Link href="/communities/commercial-mixed-use" className="text-primary font-medium hover:underline w-fit">
                  Explore mixed-use management &rarr;
                </Link>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">Senior attention, every community.</h3>
              <p className="text-muted-foreground leading-relaxed">
                We are building a deliberately focused portfolio. Your board deals with experienced, licensed people who know your corporation by name, whatever its size.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">A back office that runs on modern software.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Arrears follow-up, maintenance requests, vendor quotes, and board reports run on systems our managers supervise, so nothing sits in an inbox. You see the status of everything.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">Proof, not promises.</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our licence, our insurance, our response standard, and a sample of the monthly board pack are all on this site. Ask any firm you are comparing us with for the same.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Board Pack Section */}
      <section className="py-20 md:py-32 bg-muted/20 border-t border-border">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">See what your board gets every month.</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                A clear financial summary, arrears status, maintenance log, and the decisions that need you. Written so a first-year director can follow it.
              </p>
              <a href="#" className={cn(buttonVariants({ size: "lg" }), "flex items-center gap-2 w-fit")}>
                <FileText className="h-5 w-5" /> View a sample board pack
              </a>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-muted rounded-xl border border-border shadow-xl overflow-hidden relative group">
                <div className="absolute inset-0 flex items-center justify-center p-8 bg-background/50 backdrop-blur-sm">
                  <div className="text-center">
                    <FileText className="h-16 w-16 text-primary mx-auto mb-4 opacity-80" />
                    <p className="font-medium text-lg">Sample Board Pack</p>
                    <p className="text-sm text-muted-foreground mt-2">Prepared for illustration</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 bg-primary text-primary-foreground text-center">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-white">Get a proposal your board can compare.</h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 leading-relaxed">
              Tell us about your community in three minutes. We reply within one business day with a real scope and a real fee.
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
