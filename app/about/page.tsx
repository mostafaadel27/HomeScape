'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Trophy, Users, Globe2, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Narrative Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block font-jakarta">
              Our Philosophy
            </span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 font-jakarta leading-[0.9] text-foreground">
              Architecture is <br />
              <span className="text-primary italic font-light">Silent Poetry.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground/80 max-w-3xl font-medium leading-relaxed">
              HomeScape was founded on the belief that a home is more than a residence—it is a sanctuary, a masterpiece, and a reflection of the soul. We curate only the world's most evocative architectural achievements.
            </p>
          </motion.div>
        </div>
        
        {/* Subtle background text */}
        <div className="absolute top-20 right-[-10%] select-none pointer-events-none opacity-[0.03] text-[20vw] font-black font-jakarta whitespace-nowrap">
          HOMESCAPE
        </div>
      </section>

      {/* Brand Pillars */}
      <section className="py-32 bg-muted/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-white/5"
            >
              <Image 
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Architecture Detail" 
                fill 
                className="object-cover"
              />
            </motion.div>
            
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-4xl font-extrabold tracking-tighter font-jakarta text-foreground">A Legacy of <span className="text-primary">Stewardship</span></h2>
                <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                  We don't just list properties; we steward legacies. Every residence in our collection undergoes a rigorous "Aesthetic Audit"—a 140-point verification of its architectural integrity, historical significance, and environmental harmony.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold font-jakarta text-foreground uppercase tracking-widest text-xs">Unrivaled Quality</h3>
                  <p className="text-sm text-muted-foreground font-medium">98% of applicants do not meet our aesthetic selection criteria.</p>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <Globe2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold font-jakarta text-foreground uppercase tracking-widest text-xs">Global Reach</h3>
                  <p className="text-sm text-muted-foreground font-medium">Active presence in 14 countries across 4 continents.</p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Acquisition Journey */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl font-extrabold tracking-tighter font-jakarta text-foreground mb-6">The Acquisition <span className="text-primary italic">Journey</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">Transparent, secure, and bespoke. We guide you through every milestone of home ownership.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[60px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent z-0" />
            
            {[
              { step: '01', title: 'Curation', desc: 'Identify residences that align with your architectural profile.' },
              { step: '02', title: 'Confidential Brief', desc: 'Receive private dossiers and drone fly-throughs of the estate.' },
              { step: '03', title: 'Atelier Access', desc: 'Meet our directors for a private viewing and legal clearance.' },
              { step: '04', title: 'Stewardship', desc: 'Finalize terms and receive the keys to your new sanctuary.' },
            ].map((item, idx) => (
              <motion.div 
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="relative z-10 flex flex-col items-center text-center space-y-6 group cursor-default"
              >
                <div className="w-24 h-24 rounded-full bg-background border-4 border-muted flex items-center justify-center text-2xl font-black font-jakarta text-primary group-hover:border-primary group-hover:shadow-primary/20 transition-all duration-500 shadow-xl">
                  {item.step}
                </div>
                <div className="px-4">
                  <h3 className="text-xl font-bold font-jakarta mb-3 uppercase tracking-tighter group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-40 bg-muted/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
             <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter font-jakarta text-foreground">
              Begin your <span className="text-primary italic font-light">Journey.</span>
            </h2>
            <p className="text-xl text-muted-foreground/80 font-medium max-w-2xl mx-auto">
              Join an exclusive network of collectors, architects, and visionaries. Our concierge is ready to assist you.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/contact" className="group bg-foreground text-background hover:bg-primary hover:text-primary-foreground px-12 py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] transition-all transform hover:-translate-y-1 shadow-2xl font-jakarta flex items-center gap-3">
                Join the Private Network
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </Link>
              <Link href="/properties" className="bg-transparent border-2 border-border/50 text-foreground hover:border-foreground px-12 py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] transition-all font-jakarta">
                View Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
