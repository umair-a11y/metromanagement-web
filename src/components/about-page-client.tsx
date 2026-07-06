"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, CheckCircle2, Users, Sparkles, Building } from "lucide-react";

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

export function AboutPageClient() {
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
              <Users className="h-3 w-3" /> Our Organization
            </motion.div>
            <h1 className="font-heading text-5xl md:text-7xl font-black tracking-tight mb-6 text-white leading-tight">
              About Metro Management
            </h1>
            <p className="text-lg md:text-2xl text-cream/80 leading-relaxed font-heading italic">
              Stability · Stewardship · Progress
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story & Philosophy Section */}
      <section className="py-24 bg-[#181d26] border-y border-white/5 relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto items-start">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="font-heading text-3xl font-black text-white">Our Mission</h2>
              <p className="text-cream/70 text-lg leading-relaxed">
                Metro Management is a Mississauga based condominium management firm serving the GTA. The firm is led by a General licensee with more than five years of condominium management experience and a modern operations platform. We are building a deliberately focused portfolio so that every board works directly with senior people.
              </p>
              <p className="text-cream/70 text-lg leading-relaxed">
                Stability, service, and progression are our order of operations: stabilize the corporation&apos;s finances and records, service the community properly, then help it move forward.
              </p>
            </motion.div>

            {/* Credentials Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-ink/50 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-xl"
            >
              <h3 className="font-heading text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" /> Credentials
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center shrink-0 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white leading-none">CMRAO Provider</h4>
                    <p className="text-cream/60 text-sm mt-1">Licensed by the CMRAO (Licence #[VERIFY])</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="h-10 w-10 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center shrink-0 text-primary">
                    <Building className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white leading-none">Corporate Insurance</h4>
                    <p className="text-cream/60 text-sm mt-1">Fidelity and errors and omissions insurance in place [VERIFY]</p>
                  </div>
                </li>
              </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-ink relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <h2 className="font-heading text-4xl font-black text-white mb-16 text-center">Our Leadership</h2>
          
          <div className="flex justify-center max-w-6xl mx-auto">
            
            {/* Team Member Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group text-center w-full max-w-[280px] p-6 bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-primary/30 rounded-2xl transition-all duration-300"
            >
              <div className="w-40 h-40 mx-auto bg-white/5 border border-white/10 rounded-full overflow-hidden mb-6 flex items-center justify-center text-cream/40 group-hover:scale-105 transition-transform duration-300">
                {/* Simulated profile slot */}
                <Users className="h-12 w-12 text-primary opacity-60" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">Mohammad Rashid</h3>
              <p className="text-primary font-medium text-sm mt-1 uppercase tracking-widest leading-none">President</p>
              <p className="text-xs text-cream/50 mt-3 font-mono">Licence Class [VERIFY]</p>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
