import { ShieldCheck, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Metro Management | Mississauga Condo Management",
  description: "Metro Management is a Mississauga based, CMRAO licensed condominium management firm serving the GTA. Meet the licensed managers behind your community.",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromanagement.ca/" },
    { "@type": "ListItem", "position": 2, "name": "About", "item": "https://metromanagement.ca/about" }
  ]
};

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              About Metro Management
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed font-heading italic">
              Stability · Sustenance · Progression
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Metro Management is a Mississauga based condominium management firm serving the GTA. The firm is led by a General licensee with more than five years of condominium management experience and a modern operations platform. We are building a deliberately focused portfolio so that every board works directly with senior people.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Stability, service, and progression are the order of operations: stabilize the corporation&apos;s finances and records, service the community properly, then help it move forward.
              </p>
            </div>

            <div className="bg-muted/30 p-8 rounded-2xl border border-border">
              <h3 className="font-heading text-2xl font-bold mb-6">Credentials</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <ShieldCheck className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-lg text-foreground">Licensed by the CMRAO (Licence #[VERIFY])</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-lg text-foreground">Fidelity and errors and omissions insurance in place [VERIFY]</span>
                </li>
              </ul>
            </div>
            
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-muted/20 border-t border-border">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12 text-center">Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            
            {/* Team Member */}
            <div className="text-center group">
              <div className="w-48 h-48 mx-auto bg-muted rounded-full overflow-hidden mb-6 border-4 border-background shadow-md">
                {/* Replace with actual image */}
                <div className="w-full h-full bg-ink/10 flex items-center justify-center text-ink/40">
                  Photo
                </div>
              </div>
              <h3 className="font-heading text-xl font-bold">Mohammad Rashid</h3>
              <p className="text-primary font-medium mb-2">President</p>
              <p className="text-sm text-muted-foreground">Licence Class [VERIFY]</p>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}
