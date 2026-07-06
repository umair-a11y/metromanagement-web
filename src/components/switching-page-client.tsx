"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, HelpCircle, CheckCircle2 } from "lucide-react";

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

export function SwitchingPageClient() {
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
              <HelpCircle className="h-3 w-3" /> Step-by-Step Transition
            </motion.div>
            <h1 className="font-heading text-5xl md:text-7xl font-black tracking-tight mb-6 text-white leading-tight">
              Changing condo management companies, without the chaos
            </h1>
            <p className="text-lg md:text-2xl text-cream/80 leading-relaxed font-sans">
              Boards put up with mediocre management for years because switching feels risky. It is more routine than you think. Here is exactly how a transition to Metro Management works.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-[#181d26] border-y border-white/5 relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-16 relative">
              {/* Timeline Center Line */}
              <div className="hidden md:block absolute left-[39px] top-8 bottom-8 w-px bg-white/10" />

              {/* Step 00 */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative pl-8 md:pl-0 flex flex-col md:flex-row gap-8 items-start"
              >
                <div className="hidden md:flex flex-col items-center w-20 shrink-0">
                  <div className="h-20 w-20 rounded-full bg-primary/10 border-4 border-[#181d26] flex items-center justify-center text-primary font-heading font-black text-xl z-10 shadow-[0_0_20px_rgba(185,121,62,0.2)]">
                    00
                  </div>
                </div>
                <Card className="flex-1 bg-ink/40 border-white/10 p-8 rounded-2xl hover:border-primary/30 hover:bg-ink/65 transition-all">
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">Before you decide</h3>
                  <p className="text-cream/70 leading-relaxed">
                    We review your management agreement and tell you the notice period and any costs. No obligation.
                  </p>
                </Card>
              </motion.div>

              {/* Step 30 */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative pl-8 md:pl-0 flex flex-col md:flex-row gap-8 items-start"
              >
                <div className="hidden md:flex flex-col items-center w-20 shrink-0">
                  <div className="h-20 w-20 rounded-full bg-white/5 border-4 border-[#181d26] flex items-center justify-center text-cream/75 font-heading font-black text-xl z-10">
                    30
                  </div>
                </div>
                <Card className="flex-1 bg-ink/40 border-white/10 p-8 rounded-2xl hover:border-primary/30 hover:bg-ink/65 transition-all">
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">Days 1 to 30</h3>
                  <p className="text-cream/70 leading-relaxed">
                    Records, banking, vendor contracts, and keys transfer on a checklist we run with your outgoing firm. Owners get a clear introduction letter.
                  </p>
                </Card>
              </motion.div>

              {/* Step 60 */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative pl-8 md:pl-0 flex flex-col md:flex-row gap-8 items-start"
              >
                <div className="hidden md:flex flex-col items-center w-20 shrink-0">
                  <div className="h-20 w-20 rounded-full bg-white/5 border-4 border-[#181d26] flex items-center justify-center text-cream/75 font-heading font-black text-xl z-10">
                    60
                  </div>
                </div>
                <Card className="flex-1 bg-ink/40 border-white/10 p-8 rounded-2xl hover:border-primary/30 hover:bg-ink/65 transition-all">
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">Days 30 to 60</h3>
                  <p className="text-cream/70 leading-relaxed">
                    We audit what we received, flag gaps to the board, and set the reporting rhythm.
                  </p>
                </Card>
              </motion.div>

              {/* Step 90 */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative pl-8 md:pl-0 flex flex-col md:flex-row gap-8 items-start"
              >
                <div className="hidden md:flex flex-col items-center w-20 shrink-0">
                  <div className="h-20 w-20 rounded-full bg-white/5 border-4 border-[#181d26] flex items-center justify-center text-cream/75 font-heading font-black text-xl z-10">
                    90
                  </div>
                </div>
                <Card className="flex-1 bg-ink/40 border-white/10 p-8 rounded-2xl hover:border-primary/30 hover:bg-ink/65 transition-all">
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">Days 60 to 90</h3>
                  <p className="text-cream/70 leading-relaxed mb-4">
                    First full board pack cycle, budget review, and a transition report so the board knows the handover is complete.
                  </p>
                  <span className="text-xs text-cream/40 italic block">[DIRECTOR APPROVAL: future-facing standard process; directors confirm they will run it.]</span>
                </Card>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* Clear Exit reassurance */}
      <section className="py-20 bg-ink relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 text-center">
          <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-white/[0.02] border border-white/5">
            <h3 className="font-heading text-2xl font-bold text-white mb-4">A clear exit</h3>
            <p className="text-cream/75 leading-relaxed text-base">
              Your contract with us includes a clear exit too. If we ever stop earning the work, you should be able to leave without a fight. <span className="italic block mt-2 text-xs text-cream/40">[Confirm cancellation terms with directors.]</span>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#181d26] border-t border-white/5 relative">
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
                <h3 className="font-heading text-xl font-bold text-white mb-2">How much notice does our corporation have to give?</h3>
                <p className="text-cream/70 leading-relaxed font-sans">[Answers drafted after directors confirm the process.]</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border-b border-white/10 pb-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-2">Will owners&apos; pre-authorized payments break during a switch?</h3>
                <p className="text-cream/70 leading-relaxed font-sans">[Answers drafted after directors confirm the process.]</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="pb-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-2">What does a transition cost?</h3>
                <p className="text-cream/70 leading-relaxed font-sans">[Answers drafted after directors confirm the process.]</p>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
