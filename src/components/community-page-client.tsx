"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CommunityPageClientProps {
  title: string;
  heroDescription: string;
  contentTitle: string;
  contentDescription: string;
  bgImage: string;
  icon: React.ReactNode;
  features: string[];
}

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

export function CommunityPageClient({
  title,
  heroDescription,
  contentTitle,
  contentDescription,
  bgImage,
  icon,
  features
}: CommunityPageClientProps) {
  return (
    <div className="bg-ink text-cream min-h-screen selection:bg-primary selection:text-white overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center py-20 md:py-32 overflow-hidden bg-ink">
        {/* Background Image with Dark Glow Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity transform scale-105 pointer-events-none"
          style={{ 
            backgroundImage: `url('${bgImage}')`,
            filter: "brightness(0.5) contrast(1.15)"
          }}
        />
        
        {/* Radial futuristic gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(185,121,62,0.12),transparent_50%)] pointer-events-none" />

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
              {icon} Segment Focus
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="font-heading text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-8 text-white leading-tight"
            >
              {title}
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-2xl text-cream/80 mb-12 max-w-3xl leading-relaxed font-sans"
            >
              {heroDescription}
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
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-24 md:py-36 bg-[#181d26] relative">
        <div className="container max-w-screen-xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto items-start">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-black text-white mb-6">{contentTitle}</h2>
              <p className="text-cream/70 text-lg leading-relaxed mb-8">{contentDescription}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-ink/50 border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-xl"
            >
              <h3 className="font-heading text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" /> Key Commitments
              </h3>
              <ul className="space-y-4">
                {features.map((feature, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <span className="text-cream/80 leading-relaxed">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Premium Closing CTA */}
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
                buttonVariants({ size: "lg", variant: "secondary" }), 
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
