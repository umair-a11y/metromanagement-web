import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Monitor, FileCheck2, Cpu } from "lucide-react";

export default function Technology() {
  return (
    <>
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
            <Card className="border-border/50 shadow-sm bg-muted/20">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Monitor className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">A live view of your community.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Maintenance requests, arrears status, and document access in one place for directors. [Platform Name TBD]
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm bg-muted/20">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <FileCheck2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">Reports written for humans.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  The monthly board pack summarizes money, maintenance, and decisions in plain language, with the detail attached behind it.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm bg-muted/20">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Cpu className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl">AI where it helps, people where it matters.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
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
