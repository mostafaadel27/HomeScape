'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Building2, Globe, Users, Award } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { label: 'Properties Sold', value: '10K+', icon: Building2 },
    { label: 'Happy Clients', value: '25K+', icon: Users },
    { label: 'Locations Worldwide', value: '150+', icon: Globe },
    { label: 'Industry Awards', value: '45+', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Modern home architecture"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60 flex" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 text-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Redefining <span className="text-primary italic font-light">Real Estate</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto">
              We believe finding a home should be an inspiring and seamless journey, not a stressful search.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <span className="text-primary font-semibold tracking-wider uppercase text-sm">Our Story</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Designed for those who seek the extraordinary.
              </h2>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                HomeScape was founded on a simple principle: to bring clarity, transparency, and high-end design to the real estate market. 
                Whether you're searching for a penthouse in the city or a quiet villa by the sea, our curated approach guarantees quality above all else.
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                By combining cutting-edge technology with unparalleled industry expertise, we empower our clients to make decisions with absolute confidence.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Inside view of modern apartment"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center gap-4"
                >
                  <div className="w-16 h-16 bg-card border border-border shadow-sm rounded-full flex items-center justify-center text-primary">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-4xl font-bold text-foreground mb-2">{stat.value}</h3>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      
    </div>
  );
}
