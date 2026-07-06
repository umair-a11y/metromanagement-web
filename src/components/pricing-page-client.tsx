"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins, Check, ListPlus, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export function PricingPageClient() {
  return (
    <div className="bg-ink text-cream min-h-screen selection:bg-primary selection:text-white overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center py-20 md:py-32 overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-[url('/images/hero_cityscape.png')] bg-cover bg-center opacity-10 mix-blend-luminosity pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink to-ink pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(185,121,62,0.1),transparent_50%)] pointer-events-none" />

        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-6"
            >
              <Coins className="h-3 w-3" /> Fee Transparency
            </motion.div>
            <h1 className="font-heading text-5xl md:text-7xl font-black tracking-tight mb-6 text-white leading-tight">
              How condo management fees work
            </h1>
            <p className="text-lg md:text-2xl text-cream/80 leading-relaxed font-sans">
              No condo management firm in the GTA publishes prices, which is exactly why boards cannot tell a fair fee from a padded one. We will not pretend one number fits every community, but we can show you how the number is built.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Model Section */}
      <section className="py-24 bg-[#181d26] border-y border-white/5 relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch"
          >
            
            {/* Card 1: Drives the Fee */}
            <motion.div variants={fadeInUp} className="flex">
              <Card className="bg-ink/40 border-white/10 hover:border-primary/30 transition-all duration-300 shadow-xl hover:shadow-[0_0_35px_rgba(185,121,62,0.1)] flex flex-col h-full rounded-2xl group w-full">
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <Coins className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-2xl text-white">What drives the fee</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-between">
                  <p className="text-cream/70 leading-relaxed text-sm">
                    Unit count, asset complexity, staffing, meeting schedule, service level, and the state of the records we inherit. A 60 unit townhouse corporation with clean books is priced very differently from a 300 unit tower with site staff.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 2: Always Included */}
            <motion.div variants={fadeInUp} className="flex">
              <Card className="bg-ink/40 border-primary/30 hover:border-primary/50 transition-all duration-300 shadow-xl hover:shadow-[0_0_35px_rgba(185,121,62,0.15)] flex flex-col h-full rounded-2xl group w-full border-2 relative">
                <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 rotate-12 z-20">
                  <span className="px-3 py-1 bg-primary text-white text-[9px] font-bold tracking-widest uppercase rounded-full">Included</span>
                </div>
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/15 border border-primary/30 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <Check className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-2xl text-white">What is always included</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-between">
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-cream/80"><CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> Day-to-day Management</div>
                    <div className="flex items-center gap-2 text-sm text-cream/80"><CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> Administration & Records</div>
                    <div className="flex items-center gap-2 text-sm text-cream/80"><CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> Financial Reporting</div>
                    <div className="flex items-center gap-2 text-sm text-cream/80"><CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> Arrears Follow-Up</div>
                    <div className="flex items-center gap-2 text-sm text-cream/80"><CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> Comprehensive Board Pack</div>
                  </div>
                  <p className="text-cream/50 text-xs">No surprise line items or extra charges for routine operations.</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 3: Costs Extra */}
            <motion.div variants={fadeInUp} className="flex">
              <Card className="bg-ink/40 border-white/10 hover:border-primary/30 transition-all duration-300 shadow-xl hover:shadow-[0_0_35px_rgba(185,121,62,0.1)] flex flex-col h-full rounded-2xl group w-full">
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <ListPlus className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-2xl text-white">What costs extra</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-between">
                  <p className="text-cream/70 leading-relaxed text-sm mb-4">
                    Stated up front before we sign.
                  </p>
                  <p className="text-cream/50 text-xs italic">
                    [DIRECTOR APPROVAL: publish Metro&apos;s real chargeback list; Uriel drafts a standard list on request.]
                  </p>
                </CardContent>
              </Card>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-ink relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl font-black mb-12 text-center text-white">Frequently asked questions</h2>
            <div className="space-y-8">
              
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border-b border-white/10 pb-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-2">What does condo management cost per unit in Ontario?</h3>
                <p className="text-cream/70 leading-relaxed font-sans">Ranges vary widely by building type, age, and service level. A 60-unit townhouse corporation will have a very different per-unit cost than a 300-unit high-rise with site staff. We provide an exact written fee for your community within one business day.</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border-b border-white/10 pb-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-2">Are status certificates included?</h3>
                <p className="text-cream/70 leading-relaxed font-sans">Status certificate preparation is typically charged directly to the requesting owner or purchaser at the statutory rate, not to the corporation&apos;s operating budget.</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="pb-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-2">Do you charge for board meetings?</h3>
                <p className="text-cream/70 leading-relaxed font-sans">Your management agreement includes a set number of regular board meetings per year. Additional meetings or special owners&apos; meetings may be subject to a stated chargeback.</p>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-[#181d26] to-ink text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-white">Get your number.</h2>
            <p className="text-lg md:text-xl text-cream/85 mb-10 leading-relaxed">
              Three minutes of details about your community gets you a written fee in one business day.
            </p>
            <Link 
              href="/request-a-proposal" 
              className={cn(
                buttonVariants({ size: "lg" }), 
                "text-base font-bold shadow-[0_4px_20px_rgba(185,121,62,0.3)] hover:scale-105 transition-all text-white py-6 px-10 rounded-xl bg-gradient-to-r from-[#B9793E] to-[#9c5f2b] border-none"
              )}
            >
              Request a Proposal
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
