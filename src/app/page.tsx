import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-ink text-cream py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary via-ink to-ink pointer-events-none" />
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white leading-tight">
              Condominium management built for smaller communities.
            </h1>
            <p className="text-lg md:text-xl text-cream/80 mb-10 max-w-2xl leading-relaxed">
              Metro Management serves townhouse and boutique condominium corporations across the GTA. Licensed managers, a modern back office, and reporting your board can actually read. No call centres. No getting lost behind a portfolio of towers.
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
            <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Fidelity bonded</span>
            <span className="hidden md:inline">·</span>
            <span className="flex items-center gap-2">Based in Mississauga, serving the GTA</span>
            <span className="hidden md:inline">·</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Every inquiry answered within one business day</span>
          </div>
        </div>
      </div>

      {/* The Problem Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Sound familiar?</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Your property manager takes a week to answer email. The monthly report is a bank statement and nothing else. Fees go up and nobody can explain why. If your corporation has 40 townhouses instead of 400 suites, most management firms give you their newest manager and their slowest service. Metro Management was built around communities like yours instead.
            </p>
          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-20 bg-muted/50">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-background border-border/50 shadow-sm">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                </div>
                <CardTitle className="font-heading text-xl">Made for townhouse and boutique corps.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  We work with communities of roughly 20 to 150 units on purpose. Your board deals with a senior manager, not whoever was left over.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background border-border/50 shadow-sm">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <CardTitle className="font-heading text-xl">A back office that runs on modern software.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Arrears follow-up, maintenance requests, vendor quotes, and board reports are handled by systems our managers supervise, so nothing sits in an inbox. You see the status of everything.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background border-border/50 shadow-sm">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <CardTitle className="font-heading text-xl">Proof, not promises.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Our licence, our bond, our response standards, and a sample of the monthly board pack are all on this site. Ask any other firm for the same before you sign with them.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Honest Advantage Section */}
      <section className="py-20 md:py-32 bg-ink text-cream relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-white">The advantage of a firm that is not stretched thin.</h2>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              Large managers in the GTA carry hundreds of buildings per office. We are deliberately building a small portfolio, which means your community gets the attention those firms gave their clients twenty years ago, delivered with software they still do not use. Early boards also get something rare in this industry: real influence over how their service is set up.
            </p>
          </div>
        </div>
      </section>

      {/* Sample Board Pack Section */}
      <section className="py-20 md:py-32 bg-background border-t border-border">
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
