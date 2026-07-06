import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function TownhouseManagement() {
  return (
    <>
      <section className="bg-ink text-cream py-20 md:py-32">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
              Townhouse condominium management in the GTA
            </h1>
            <p className="text-lg md:text-xl text-cream/80 leading-relaxed">
              Townhouse corporations are the communities big management firms quietly deprioritize. Smaller budgets, no concierge desk, and a fee that does not excite them. The result is slow responses, thin reporting, and a board doing unpaid work to cover the gaps. Metro Management works with townhouse and boutique corporations as a focus, not a leftover.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-background">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">What is different about managing townhouses?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Grounds, roofs, fences, driveways, and water lines replace elevators and HVAC plants. Costs are spread across fewer units, so every contract matters more. Directors live next door to the owners they represent. We plan and report with those realities in mind.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">What your corporation gets.</h3>
              <p className="text-muted-foreground leading-relaxed">
                A licensed condominium manager responsible for your community. Preventive maintenance planned around townhouse assets. Vendor quotes compared in writing. Arrears handled early and courteously. A monthly board pack in plain language. Annual budget prepared with your reserve fund study, not around it.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4">What we do not do.</h3>
              <p className="text-muted-foreground leading-relaxed">
                We do not represent corporations at the Landlord and Tenant Board and we do not provide legal services. When an issue needs a lawyer or paralegal, we say so early and hand it off properly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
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
