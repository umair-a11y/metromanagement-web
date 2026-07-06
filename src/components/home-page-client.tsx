"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock, ShieldCheck, CheckCircle2, Building, Home, Building2, Store, ArrowRight, Eye, Sparkles } from "lucide-react";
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
      staggerChildren: 0.15
    }
  }
};

export function HomePageClient() {
  return (
    <div className="bg-ink text-cream min-h-screen selection:bg-primary selection:text-white overflow-hidden">
      
      {/* Futuristic Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 md:py-32 overflow-hidden bg-ink">
        {/* Background Image with Dark Glow Overlay */}
        <div 
          className="absolute inset-0 bg-[url('/images/hero_cityscape.png')] bg-cover bg-center opacity-40 mix-blend-luminosity transform scale-105 pointer-events-none"
          style={{ filter: "brightness(0.6) contrast(1.2)" }}
        />
        
        {/* Radial futuristic gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(185,121,62,0.15),transparent_50%)] pointer-events-none" />

        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-md"
            >
              <Sparkles className="h-3 w-3 animate-pulse" /> Stability · Stewardship · Progress
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 text-white leading-[1.05]"
            >
              Condominium management, <br className="hidden md:inline" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#e5c158] via-[#B9793E] to-[#9c5f2b] drop-shadow-[0_2px_10px_rgba(185,121,62,0.2)]">
                done in the open.
              </span>
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-2xl text-cream/80 mb-12 max-w-3xl leading-relaxed font-sans"
            >
              Metro Management is a licensed, insured condominium management firm serving the GTA. High-rise, low-rise, townhouse, and mixed-use communities. Senior managers, a modern back office, and reporting your board can read without a translator.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link 
                href="/request-a-proposal" 
                className={cn(
                  buttonVariants({ size: "lg" }), 
                  "text-base font-bold shadow-[0_4px_20px_rgba(185,121,62,0.4)] hover:shadow-[0_4px_30px_rgba(185,121,62,0.6)] transition-all bg-gradient-to-r from-[#B9793E] to-[#9c5f2b] border-none text-white py-6 px-8 rounded-xl"
                )}
              >
                Request a Proposal
              </Link>
              <Link 
                href="/pricing" 
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }), 
                  "text-base font-bold bg-white/5 border-white/10 text-cream hover:bg-white/15 hover:text-white backdrop-blur-md py-6 px-8 rounded-xl transition-all"
                )}
              >
                See how fees work
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Floating Futuristic Trust Bar */}
      <div className="relative -mt-8 z-20 max-w-6xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            
            <div className="flex items-center gap-4 border-r border-white/10 last:border-0 pr-4 md:border-r-0 lg:border-r">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-[11px] text-cream/50 uppercase tracking-widest leading-none font-bold">Licence Status</p>
                <p className="text-sm text-white font-medium mt-1.5">CMRAO Licensed (#[VERIFY])</p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-r border-white/10 last:border-0 pr-4 md:border-r-0 lg:border-r">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-[11px] text-cream/50 uppercase tracking-widest leading-none font-bold">Protection</p>
                <p className="text-sm text-white font-medium mt-1.5">Fidelity & E&O Insured</p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-r border-white/10 last:border-0 pr-4 md:border-r-0 lg:border-r">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <Building className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-[11px] text-cream/50 uppercase tracking-widest leading-none font-bold">Coverage Area</p>
                <p className="text-sm text-white font-medium mt-1.5">Mississauga & GTA</p>
              </div>
            </div>

            <div className="flex items-center gap-4 last:border-0 pr-4">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-[11px] text-cream/50 uppercase tracking-widest leading-none font-bold">Response SLA</p>
                <p className="text-sm text-white font-medium mt-1.5">Reply within 1 business day</p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* The Standard Section */}
      <section className="py-24 md:py-36 bg-ink relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="font-heading text-3xl md:text-5xl font-black text-white mb-8 tracking-tight"
            >
              What your board should expect from its manager.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-2xl text-cream/70 leading-relaxed font-sans max-w-3xl mx-auto"
            >
              A reply you do not have to chase. A monthly report that explains where the money went and why. A budget built with your reserve fund study, not around it. Vendors who compete for your work in writing. And a licence number you can look up. This is not a premium tier. It is the standard we hold ourselves to for every community we manage.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Communities Section */}
      <section className="py-24 md:py-36 bg-[#181d26] border-y border-white/5 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01),transparent_70%)] pointer-events-none" />
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-heading text-4xl md:text-5xl font-black text-white mb-6">Communities we manage</h2>
            <p className="text-cream/60 text-lg">Four dedicated categories. Customized management solutions designed around specific community assets.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* Card 1: High-rise */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink flex flex-col h-[320px] shadow-lg cursor-pointer"
            >
              {/* Card BG Image */}
              <div 
                className="absolute inset-0 bg-[url('/images/high_rise_condo.png')] bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none" 
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-transparent z-10" />
              {/* Futuristic subtle glow line on hover */}
              <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/40 rounded-2xl z-20 transition-colors duration-500 pointer-events-none" />
              
              <div className="relative z-20 p-8 mt-auto flex flex-col justify-end h-full">
                <div className="flex items-center gap-3 mb-2 text-primary">
                  <Building2 className="h-6 w-6" />
                  <h3 className="font-heading text-2xl font-bold text-white">High-rise and mid-rise</h3>
                </div>
                <p className="text-cream/80 text-sm leading-relaxed mb-6 max-w-md">
                  Elevators, HVAC plants, staff, and amenity operations, managed with the systems a vertical community needs.
                </p>
                <Link href="/communities/high-rise" className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider hover:text-white transition-colors group/link">
                  Explore high-rise management <ArrowRight className="h-4 w-4 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Card 2: Townhouse */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink flex flex-col h-[320px] shadow-lg cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-[url('/images/townhouse_gta.png')] bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-transparent z-10" />
              <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/40 rounded-2xl z-20 transition-colors duration-500 pointer-events-none" />
              
              <div className="relative z-20 p-8 mt-auto flex flex-col justify-end h-full">
                <div className="flex items-center gap-3 mb-2 text-primary">
                  <Home className="h-6 w-6" />
                  <h3 className="font-heading text-2xl font-bold text-white">Townhouse communities</h3>
                </div>
                <p className="text-cream/80 text-sm leading-relaxed mb-6 max-w-md">
                  Grounds, roofs, driveways, and water lines, where every contract is spread across fewer units and matters more.
                </p>
                <Link href="/communities/townhouse" className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider hover:text-white transition-colors group/link">
                  Explore townhouse management <ArrowRight className="h-4 w-4 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Card 3: Boutique */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink flex flex-col h-[320px] shadow-lg cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-[url('/images/boutique_condo.png')] bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-transparent z-10" />
              <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/40 rounded-2xl z-20 transition-colors duration-500 pointer-events-none" />
              
              <div className="relative z-20 p-8 mt-auto flex flex-col justify-end h-full">
                <div className="flex items-center gap-3 mb-2 text-primary">
                  <Building className="h-6 w-6" />
                  <h3 className="font-heading text-2xl font-bold text-white">Low-rise and boutique</h3>
                </div>
                <p className="text-cream/80 text-sm leading-relaxed mb-6 max-w-md">
                  Smaller corporations deserve senior attention, not the newest manager on the roster.
                </p>
                <Link href="/communities/low-rise-boutique" className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider hover:text-white transition-colors group/link">
                  Explore boutique management <ArrowRight className="h-4 w-4 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            {/* Card 4: Commercial */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink flex flex-col h-[320px] shadow-lg cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-[url('/images/commercial_mixed.png')] bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-transparent z-10" />
              <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/40 rounded-2xl z-20 transition-colors duration-500 pointer-events-none" />
              
              <div className="relative z-20 p-8 mt-auto flex flex-col justify-end h-full">
                <div className="flex items-center gap-3 mb-2 text-primary">
                  <Store className="h-6 w-6" />
                  <h3 className="font-heading text-2xl font-bold text-white">Commercial and mixed-use</h3>
                </div>
                <p className="text-cream/80 text-sm leading-relaxed mb-6 max-w-md">
                  Shared facilities and cost allocation handled with financial reporting your auditor will like.
                </p>
                <Link href="/communities/commercial-mixed-use" className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider hover:text-white transition-colors group/link">
                  Explore mixed-use management <ArrowRight className="h-4 w-4 transform group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section className="py-24 md:py-36 bg-ink relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors relative group"
            >
              <div className="font-heading font-black text-6xl text-primary/10 group-hover:text-primary/25 transition-colors mb-4">01</div>
              <h3 className="font-heading text-2xl font-bold text-white mb-4">Senior attention, every community.</h3>
              <p className="text-cream/70 leading-relaxed">
                We are building a deliberately focused portfolio. Your board deals with experienced, licensed people who know your corporation by name, whatever its size.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors relative group"
            >
              <div className="font-heading font-black text-6xl text-primary/10 group-hover:text-primary/25 transition-colors mb-4">02</div>
              <h3 className="font-heading text-2xl font-bold text-white mb-4">A back office built on modern software.</h3>
              <p className="text-cream/70 leading-relaxed">
                Arrears follow-up, maintenance requests, vendor quotes, and board reports run on systems our managers supervise, so nothing sits in an inbox. You see the status of everything.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors relative group"
            >
              <div className="font-heading font-black text-6xl text-primary/10 group-hover:text-primary/25 transition-colors mb-4">03</div>
              <h3 className="font-heading text-2xl font-bold text-white mb-4">Proof, not promises.</h3>
              <p className="text-cream/70 leading-relaxed">
                Our licence, our insurance, our response standard, and a sample of the monthly board pack are all on this site. Ask any firm you are comparing us with for the same.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Futuristic Sample Board Pack Section */}
      <section className="py-24 md:py-36 bg-[#181d26] border-t border-white/5 relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-black text-white mb-6">See what your board gets every month.</h2>
              <p className="text-lg text-cream/70 mb-10 leading-relaxed">
                A clear financial summary, arrears status, maintenance log, and the decisions that need you. Written so a first-year director can follow it.
              </p>
              <a 
                href="#" 
                className={cn(
                  buttonVariants({ size: "lg" }), 
                  "inline-flex items-center gap-3 bg-[#B9793E] hover:bg-[#9c5f2b] text-white px-8 py-6 rounded-xl font-bold shadow-[0_4px_20px_rgba(185,121,62,0.3)] transition-all"
                )}
              >
                <FileText className="h-5 w-5" /> View a sample board pack
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              {/* Outer futuristic glowing bezel frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-white/5 rounded-2xl blur-xl pointer-events-none opacity-60" />
              
              <div className="relative aspect-[4/3] bg-ink rounded-2xl border-2 border-white/10 shadow-2xl overflow-hidden group">
                <div 
                  className="absolute inset-0 bg-[url('/images/board_pack_preview.png')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105 pointer-events-none" 
                />
                
                {/* Floating HUD element on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent flex items-center justify-center p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm">
                  <div className="text-center p-6 bg-ink/80 rounded-xl border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                    <Eye className="h-10 w-10 text-primary mx-auto mb-3" />
                    <p className="font-heading text-lg font-bold text-white">Full-size Interactive Preview</p>
                    <p className="text-xs text-cream/50 mt-1">Sample Financials & Decision Matrices</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Premium Closing CTA */}
      <section className="py-32 bg-gradient-to-b from-[#181d26] to-ink relative overflow-hidden">
        {/* Glow lights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-4xl md:text-6xl font-black mb-8 text-white tracking-tight"
            >
              Get a proposal your board can compare.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-lg md:text-xl text-cream/80 mb-12 leading-relaxed"
            >
              Tell us about your community in three minutes. We reply within one business day with a real scope and a real fee.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link 
                href="/request-a-proposal" 
                className={cn(
                  buttonVariants({ size: "lg" }), 
                  "text-lg font-bold shadow-[0_5px_25px_rgba(185,121,62,0.5)] hover:shadow-[0_5px_35px_rgba(185,121,62,0.7)] transition-all bg-gradient-to-r from-[#B9793E] via-[#d4af37] to-[#B9793E] hover:scale-105 border-none text-white py-8 px-12 rounded-xl"
                )}
              >
                Request a Proposal
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
