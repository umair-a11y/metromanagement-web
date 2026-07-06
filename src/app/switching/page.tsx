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
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              Changing condo management companies, without the chaos
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              Boards put up with mediocre management for years because switching feels risky. It is more routine than you think. Here is exactly how a transition to Metro Management works.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background relative before:absolute before:inset-0 before:bg-[url('/grid.svg')] before:bg-center before:opacity-[0.03] before:pointer-events-none">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-12">
              
              <div className="relative pl-8 md:pl-0">
                <div className="hidden md:block absolute left-[39px] top-8 bottom-[-3rem] w-px bg-border" />
                
                <div className="md:flex gap-12 items-start relative">
                  <div className="hidden md:flex flex-col items-center w-20 shrink-0">
                    <div className="h-20 w-20 rounded-full bg-primary/10 border-4 border-background flex items-center justify-center text-primary font-heading font-bold text-xl z-10">
                      00
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold mb-3">Before you decide.</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      We review your management agreement and tell you the notice period and any costs. No obligation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative pl-8 md:pl-0">
                <div className="hidden md:block absolute left-[39px] top-8 bottom-[-3rem] w-px bg-border" />
                <div className="md:flex gap-12 items-start relative">
                  <div className="hidden md:flex flex-col items-center w-20 shrink-0">
                    <div className="h-20 w-20 rounded-full bg-muted border-4 border-background flex items-center justify-center text-foreground font-heading font-bold text-xl z-10">
                      30
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold mb-3">Days 1 to 30.</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      Records, banking, vendor contracts, and keys transfer on a checklist we run with your outgoing firm. Owners get a clear introduction letter.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative pl-8 md:pl-0">
                <div className="hidden md:block absolute left-[39px] top-8 bottom-[-3rem] w-px bg-border" />
                <div className="md:flex gap-12 items-start relative">
                  <div className="hidden md:flex flex-col items-center w-20 shrink-0">
                    <div className="h-20 w-20 rounded-full bg-muted border-4 border-background flex items-center justify-center text-foreground font-heading font-bold text-xl z-10">
                      60
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold mb-3">Days 30 to 60.</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      We audit what we received, flag gaps to the board, and set the reporting rhythm.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative pl-8 md:pl-0">
                <div className="md:flex gap-12 items-start relative">
                  <div className="hidden md:flex flex-col items-center w-20 shrink-0">
                    <div className="h-20 w-20 rounded-full bg-muted border-4 border-background flex items-center justify-center text-foreground font-heading font-bold text-xl z-10">
                      90
                    </div>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold mb-3">Days 60 to 90.</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      First full board pack cycle, budget review, and a transition report so the board knows the handover is complete.
                      <br /><span className="text-sm text-muted-foreground italic mt-2 block">[DIRECTOR APPROVAL: future-facing standard process; directors confirm they will run it.]</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="font-heading text-2xl font-bold mb-4">A clear exit.</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Your contract with us includes a clear exit too. If we ever stop earning the work, you should be able to leave without a fight. <span className="italic">[Confirm cancellation terms with directors.]</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl font-bold mb-8">Frequently asked questions</h2>
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-xl mb-2">How much notice does our corporation have to give?</h3>
                <p className="text-muted-foreground">[Answers drafted after directors confirm the process.]</p>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Will owners&apos; pre-authorized payments break during a switch?</h3>
                <p className="text-muted-foreground">[Answers drafted after directors confirm the process.]</p>
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">What does a transition cost?</h3>
                <p className="text-muted-foreground">[Answers drafted after directors confirm the process.]</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
