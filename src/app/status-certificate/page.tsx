import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone } from "lucide-react";

export default function StatusCertificate() {
  return (
    <>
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
                  Pursuant to the Condominium Act, 1998, Metro Management provides status certificates within 10 days of receiving a written request and the required fee.
                </p>
                <p>
                  The statutory fee for a status certificate is <strong>$100.00</strong> (including taxes).
                </p>
              </CardContent>
            </Card>

            <h2 className="font-heading text-2xl font-bold mb-6">How to request</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <Card className="bg-muted/20 border-border/50">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">By Email</h3>
                  <p className="text-muted-foreground mb-4">Send your request detailing the property address and unit number.</p>
                  <a href="mailto:info@metromanagement.ca" className="text-primary font-medium hover:underline">info@metromanagement.ca</a>
                </CardContent>
              </Card>

              <Card className="bg-muted/20 border-border/50">
                <CardContent className="p-8 text-center flex flex-col items-center">
                  <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">By Phone</h3>
                  <p className="text-muted-foreground mb-4">Call our office during standard business hours for immediate assistance.</p>
                  <a href="tel:+16478362737" className="text-primary font-medium hover:underline">(647) 836-2737</a>
                </CardContent>
              </Card>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
