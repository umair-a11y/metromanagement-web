"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calculator, Wrench, Users, ArrowRight, ShieldCheck, CheckCircle2, Sparkles } from "lucide-react";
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

export function ServicesPageClient() {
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
              <Sparkles className="h-3 w-3" /> Core Capabilities
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="font-heading text-5xl md:text-7xl font-black tracking-tight mb-6 text-white leading-tight"
            >
              Full-service condominium management
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-2xl text-cream/80 leading-relaxed font-sans"
            >
              One monthly fee covers management, administration, and financial services. Here is what that actually means.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-24 bg-[#181d26] border-y border-white/5 relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            
            {/* Card 1: Administration */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-ink/40 border-white/10 hover:border-primary/30 transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(185,121,62,0.1)] flex flex-col h-full rounded-2xl group cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-primary/5 rounded-full blur-[40px] pointer-events-none" />
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                    <FileText className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-2xl text-white group-hover:text-primary transition-colors">Administration</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-between">
                  <p className="text-cream/70 leading-relaxed text-base">
                    Records, notices, meeting packages, minutes support, status certificates on time, insurance renewals tracked, Condominium Act deadlines met.
                  </p>
                  <div className="border-t border-white/5 pt-6 mt-8 flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    Standard Inclusion <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 2: Financial */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-ink/40 border-white/10 hover:border-primary/30 transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(185,121,62,0.1)] flex flex-col h-full rounded-2xl group cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-primary/5 rounded-full blur-[40px] pointer-events-none" />
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                    <Calculator className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-2xl text-white group-hover:text-primary transition-colors">Financial Management</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-between">
                  <p className="text-cream/70 leading-relaxed text-base mb-4">
                    Monthly statements your treasurer can read, budget preparation, reserve fund planning support, arrears follow-up that starts early, and a clear audit trail. Corporation funds are held in the corporation&apos;s own accounts.
                  </p>
                  <span className="text-xs text-cream/40 italic block">[VERIFY account language with directors.]</span>
                  <div className="border-t border-white/5 pt-6 mt-6 flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    Standard Inclusion <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 3: Maintenance */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-ink/40 border-white/10 hover:border-primary/30 transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(185,121,62,0.1)] flex flex-col h-full rounded-2xl group cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-primary/5 rounded-full blur-[40px] pointer-events-none" />
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                    <Wrench className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-2xl text-white group-hover:text-primary transition-colors">Maintenance & Vendors</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-between">
                  <p className="text-cream/70 leading-relaxed text-base mb-4">
                    Requests logged and tracked to closure, competitive quotes in writing, contractor performance reviewed, emergencies answered around the clock.
                  </p>
                  <span className="text-xs text-cream/40 italic block">[VERIFY 24/7 arrangement before claiming.]</span>
                  <div className="border-t border-white/5 pt-6 mt-6 flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    Standard Inclusion <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 4: Board Support */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-ink/40 border-white/10 hover:border-primary/30 transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(185,121,62,0.1)] flex flex-col h-full rounded-2xl group cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-primary/5 rounded-full blur-[40px] pointer-events-none" />
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-2xl text-white group-hover:text-primary transition-colors">Board Support</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-between">
                  <p className="text-cream/70 leading-relaxed text-base">
                    Agenda preparation, action lists after every meeting, plain-language guidance on the Act, and honest advice when the cheap option is the wrong one.
                  </p>
                  <div className="border-t border-white/5 pt-6 mt-8 flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    Standard Inclusion <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-[#181d26] to-ink text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-white">Get a proposal your board can compare.</h2>
            <p className="text-lg md:text-xl text-cream/85 mb-10 leading-relaxed">
              Tell us about your community in three minutes. We reply within one business day with a real scope and a real fee.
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
