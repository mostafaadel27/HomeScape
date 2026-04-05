'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ShieldCheck, ArrowRight, Clock, UserCheck } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-32 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          {/* Contact Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-16"
          >
            <div>
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-6 block font-jakarta">
                Private Inquiries
              </span>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 font-jakarta leading-[0.9] text-foreground">
                The <br />
                <span className="text-primary italic font-light">Concierge.</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground/80 max-w-xl font-medium leading-relaxed">
                Connect with our Global Portfolio Directors. We ensure total discretion and bespoke service for every transaction.
              </p>
            </div>

            <div className="space-y-10 pt-10 border-t border-border/40">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-muted/50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-jakarta">Global Operations</p>
                  <p className="text-2xl font-extrabold tracking-tighter text-foreground font-jakarta">concierge@homescape.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-muted/50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-jakarta">24/7 Priority Line</p>
                  <p className="text-2xl font-extrabold tracking-tighter text-foreground font-jakarta">+44 (0) 20 7946 0123</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-muted/50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-jakarta">HQ / Atelier</p>
                  <p className="text-2xl font-extrabold tracking-tighter text-foreground font-jakarta italic">London & Positano</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-10 max-w-md">
              <div className="p-6 rounded-3xl bg-muted/20 border border-border/40 text-center space-y-2">
                <Clock className="w-5 h-5 mx-auto text-primary opacity-60" />
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground font-jakarta">Initial Response</p>
                <p className="text-sm font-extrabold text-foreground font-jakarta">Under 4 Hours</p>
              </div>
              <div className="p-6 rounded-3xl bg-muted/20 border border-border/40 text-center space-y-2">
                <UserCheck className="w-5 h-5 mx-auto text-primary opacity-60" />
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground font-jakarta">Client Type</p>
                <p className="text-sm font-extrabold text-foreground font-jakarta">Private Whitelisted</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="sticky top-32 bg-card rounded-[3rem] p-10 md:p-14 border border-white/10 shadow-2xl space-y-12 backdrop-blur-xl bg-gradient-to-br from-card to-muted/10">
              <div className="space-y-4">
                 <div className="w-1.5 h-8 bg-primary rounded-full mb-6" />
                <h2 className="text-3xl font-extrabold tracking-tighter font-jakarta text-foreground">A Bespoke <span className="text-primary">Engagement.</span></h2>
                <p className="text-muted-foreground font-medium">Please provide your credentials for architectural whitelisting.</p>
              </div>

              <form 
                className="space-y-8" 
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                  const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                  if (!name || !email.includes('@')) {
                    alert('Please enter a valid architectural profile name and email.');
                    return;
                  }
                  alert('Inquiry initialization initiated. Our directors will reach out via secure channel.');
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-[0.2em] px-2 text-muted-foreground font-jakarta">Legal Name</label>
                    <input id="name" name="name" required type="text" className="w-full bg-muted/40 border border-border/50 rounded-2xl px-6 py-5 outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold font-jakarta" />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-[0.2em] px-2 text-muted-foreground font-jakarta">Primary Email</label>
                    <input id="email" name="email" required type="email" className="w-full bg-muted/40 border border-border/50 rounded-2xl px-6 py-5 outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold font-jakarta" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] px-2 text-muted-foreground font-jakarta">Interest Category</label>
                    <select className="w-full bg-muted/40 border border-border/50 rounded-2xl px-6 py-5 outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold font-jakarta appearance-none">
                      <option>Portfolio Investment</option>
                      <option>Private Residence</option>
                      <option>Architectural Partnership</option>
                      <option>Press & Media</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] px-2 text-muted-foreground font-jakarta">Preferred Briefing</label>
                    <select className="w-full bg-muted/40 border border-border/50 rounded-2xl px-6 py-5 outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold font-jakarta appearance-none">
                      <option>Virtual Atelier</option>
                      <option>Physical Viewing</option>
                      <option>Secure Chat</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] px-2 text-muted-foreground font-jakarta">The Inquiry</label>
                  <textarea className="w-full bg-muted/40 border border-border/50 rounded-2xl px-6 py-5 outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold font-jakarta h-44 resize-none" placeholder="Elaborate on your architectural requirements..."></textarea>
                </div>

                <button className="w-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground py-7 rounded-[1.8rem] font-black uppercase tracking-[0.3em] text-[11px] transition-all transform hover:-translate-y-1 shadow-2xl flex items-center justify-center gap-4 group font-jakarta mt-12">
                  Initialize Engagement
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-3" />
                </button>
                
                <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  AES-256 Confidential Communication
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
