import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Status Certificate Request | Metro Management",
  description: "Request a status certificate for a condominium corporation managed by Metro Management. See fee and timeline details.",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Status Certificate Request",
  "provider": {
    "@type": "ProfessionalService",
    "name": "Metro Management"
  }
};

export default function StatusCertificate() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              Status Certificates
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              How to request a status certificate for a corporation managed by Metro Management.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background flex-1">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            
            <Card className="border-border/50 shadow-sm mb-12">
              <CardHeader>
                <CardTitle className="font-heading text-2xl">Statutory Process and Fee</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Status certificates are prepared and delivered within the timelines set by the Condominium Act. To request one, email <a href="mailto:info@metromanagement.ca" className="text-primary hover:underline">info@metromanagement.ca</a> or call <a href="tel:+16478362737" className="text-primary hover:underline">(647) 836-2737</a> with the corporation name and unit. Fee: as prescribed.
                </p>
                <p className="text-sm italic">
                  [Upgrade to online flow when first corporations sign.]
                </p>
              </CardContent>
            </Card>

            <h2 className="font-heading text-2xl font-bold mb-6">How to request</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <Card className="bg-muted/20 border-border/50 hover:border-primary/30 transition-colors cursor-pointer group">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">By Email</h3>
                  <a href="mailto:info@metromanagement.ca" className="text-primary font-medium hover:underline before:absolute before:inset-0">info@metromanagement.ca</a>
                </CardContent>
              </Card>

              <Card className="bg-muted/20 border-border/50 hover:border-primary/30 transition-colors cursor-pointer group">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">By Phone</h3>
                  <a href="tel:+16478362737" className="text-primary font-medium hover:underline before:absolute before:inset-0">(647) 836-2737</a>
                </CardContent>
              </Card>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
