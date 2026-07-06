import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export default function Switching() {
  return (
    <>
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              Changing management companies, without the chaos
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              Boards put up with mediocre management for years because switching feels risky. It is more routine than you think. Here is exactly how a transition works when your corporation moves to Metro Management.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            
            <div className="relative pl-8 md:pl-0">
              {/* Vertical line for desktop */}
              <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-border/50 -translate-x-1/2"></div>
              {/* Vertical line for mobile */}
              <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-border/50"></div>

              <div className="space-y-12">
                {/* Timeline Item 1 */}
                <div className="relative md:w-1/2 md:pr-12 md:ml-0 md:text-right">
                  <div className="absolute left-0 md:left-auto md:right-0 w-4 h-4 bg-primary rounded-full -translate-x-[21px] md:translate-x-[8px] top-1.5 border-4 border-background"></div>
                  <h3 className="font-heading text-2xl font-bold mb-2">Before you decide.</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    We review your management agreement and tell you the notice period and any costs. No obligation.
                  </p>
                </div>

                {/* Timeline Item 2 */}
                <div className="relative md:w-1/2 md:pl-12 md:ml-auto">
                  <div className="absolute left-0 w-4 h-4 bg-primary rounded-full -translate-x-[21px] md:-translate-x-[8px] top-1.5 border-4 border-background"></div>
                  <h3 className="font-heading text-2xl font-bold mb-2">Day 1 to 30.</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Records, banking, vendor contracts, and keys transfer on a checklist we run with your outgoing firm. Owners get a clear introduction letter.
                  </p>
                </div>

                {/* Timeline Item 3 */}
                <div className="relative md:w-1/2 md:pr-12 md:ml-0 md:text-right">
                  <div className="absolute left-0 md:left-auto md:right-0 w-4 h-4 bg-primary rounded-full -translate-x-[21px] md:translate-x-[8px] top-1.5 border-4 border-background"></div>
                  <h3 className="font-heading text-2xl font-bold mb-2">Day 30 to 60.</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    We audit what we received, flag gaps to the board, and set the reporting rhythm.
                  </p>
                </div>

                {/* Timeline Item 4 */}
                <div className="relative md:w-1/2 md:pl-12 md:ml-auto">
                  <div className="absolute left-0 w-4 h-4 bg-primary rounded-full -translate-x-[21px] md:-translate-x-[8px] top-1.5 border-4 border-background"></div>
                  <h3 className="font-heading text-2xl font-bold mb-2">Day 60 to 90.</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    First full board pack cycle, budget review, and a transition report so the board knows the handover is complete.
                  </p>
                </div>
              </div>
            </div>

            <Card className="mt-16 bg-primary/5 border-primary/20">
              <CardContent className="p-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
                <ShieldCheck className="h-12 w-12 text-primary shrink-0" />
                <div>
                  <h3 className="font-heading text-xl font-bold mb-2">A clear exit strategy.</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Your contract with us includes a clear exit too. If we ever stop earning the work, you should be able to leave without a fight. [Confirm exact cancellation terms with directors before publishing.]
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
