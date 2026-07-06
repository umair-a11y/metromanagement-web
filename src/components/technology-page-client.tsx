"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MonitorPlay, FileText, CheckCircle2, Cpu, Sparkles, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";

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

export function TechnologyPageClient() {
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
              <Cpu className="h-3 w-3" /> Core Technology
            </motion.div>
            <motion.h1 
              variants={fadeInUp}
              className="font-heading text-5xl md:text-7xl font-black tracking-tight mb-6 text-white leading-tight"
            >
              What your board sees
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-2xl text-cream/80 leading-relaxed font-sans"
            >
              Most management firms run on inboxes and spreadsheets and ask you to trust the results. Our back office runs on modern software, including AI-assisted workflows that our licensed managers supervise and approve.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Futuristic Dashboard Showcase Section */}
      <section className="py-24 bg-[#181d26] border-y border-white/5 relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-6xl mx-auto items-center">
            
            {/* Visual Dashboard Mockup */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 relative"
            >
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-2xl pointer-events-none opacity-45" />
              
              {/* Glassmorphic simulated dashboard */}
              <div className="relative bg-ink/90 border border-white/10 rounded-2xl p-6 shadow-2xl font-sans overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span className="text-xs text-cream/40 ml-2 font-mono">metro-board-v2.0.sh</span>
                  </div>
                  <div className="px-2 py-0.5 rounded bg-primary/20 border border-primary/30 text-[10px] text-primary uppercase font-bold tracking-widest animate-pulse">
                    Live Connection
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest">Operating Balance</p>
                    <p className="text-lg font-bold text-white mt-1">$42,390</p>
                  </div>
                  <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest">Reserve Balance</p>
                    <p className="text-lg font-bold text-[#d4af37] mt-1">$489,120</p>
                  </div>
                  <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                    <p className="text-[10px] text-cream/40 uppercase tracking-widest">Arrears Rate</p>
                    <p className="text-lg font-bold text-emerald-400 mt-1">0.8%</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/[0.01] border border-white/5 rounded-lg text-sm">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span className="text-white">Water main inspection</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] uppercase font-bold">In Progress</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/[0.01] border border-white/5 rounded-lg text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-emerald-400" />
                      <span className="text-white">Roof repairs completed</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] uppercase font-bold">Resolved</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/[0.01] border border-white/5 rounded-lg text-sm">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-primary" />
                      <span className="text-white">Vendor RFP compared</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] uppercase font-bold">3 Quotes Ready</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-cream/40 font-mono">
                  <span>Last report: 2 minutes ago</span>
                  <span>Supervisor: Mohammad Rashid (General Licence)</span>
                </div>
              </div>
            </motion.div>

            {/* Content info */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-6"
            >
              <h2 className="font-heading text-3xl md:text-4xl font-black text-white leading-tight">Technology built for clarity, not complexity.</h2>
              <p className="text-cream/70 text-lg leading-relaxed">
                Incumbents often hide behind slow back-offices and phone queues. Our custom operations engine integrates tracking at every level. Your board doesn&apos;t need to request status updates—you watch them update in real time.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Interactive Core Cards */}
      <section className="py-24 bg-ink relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            
            {/* Card 1 */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-white/[0.02] border-white/10 hover:border-primary/40 hover:bg-white/[0.04] transition-all duration-300 shadow-xl flex flex-col h-full rounded-2xl group">
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <MonitorPlay className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-xl text-white">A live view of your community</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-cream/70 leading-relaxed text-sm">
                    Maintenance requests, arrears status, and document access in one place for directors. <span className="text-xs italic block mt-2 text-cream/40">[Name platform once stack is locked; VERIFY.]</span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-white/[0.02] border-white/10 hover:border-primary/40 hover:bg-white/[0.04] transition-all duration-300 shadow-xl flex flex-col h-full rounded-2xl group">
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <FileText className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-xl text-white">Reports written for humans</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-cream/70 leading-relaxed text-sm">
                    The monthly board pack summarizes money, maintenance, and decisions in plain language, with detail attached behind it. No translator required.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-white/[0.02] border-white/10 hover:border-primary/40 hover:bg-white/[0.04] transition-all duration-300 shadow-xl flex flex-col h-full rounded-2xl group">
                <CardHeader className="p-8">
                  <div className="h-12 w-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-heading text-xl text-white">AI helper, human supervisor</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-cream/70 leading-relaxed text-sm">
                    Software drafts, tracks, and reminds. Licensed managers review, decide, and sign. Every owner-facing message is approved by a person.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

          </motion.div>
        </div>
      </section>

    </div>
  );
}
