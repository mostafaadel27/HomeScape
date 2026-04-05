'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, MapPin, ArrowRight, Building2, Home as HomeIcon, Key, TrendingUp } from 'lucide-react';
import { mockProperties } from '@/lib/data';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { useRef } from 'react';

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featuredProperties = mockProperties.filter(p => p.featured).slice(0, 3);
  
  const categories = [
    { name: 'Luxury Villas', icon: Building2, count: '124' },
    { name: 'Family Homes', icon: HomeIcon, count: '312' },
    { name: 'Modern Penthouses', icon: Key, count: '64' },
    { name: 'Investment', icon: TrendingUp, count: '89' },
  ];

  return (
    <div className="flex flex-col min-h-screen" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y }}>
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="The Glass Observance"
            fill
            className="object-cover brightness-[0.85]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background" />
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col items-center text-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ opacity }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <span className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-xl text-white border border-white/20 text-[11px] font-bold uppercase tracking-[0.25em] shadow-2xl mb-8 inline-block font-jakarta">
              The Art of Modern Living
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white mb-8 leading-[0.9] font-jakarta">
              Architecture <br className="hidden md:block"/>
              meets <span className="text-primary italic font-light tracking-normal">tranquility.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
              We curate global sanctuaries where visionary design and natural landscapes converge. Discover a home that doesn't just house you—it inspires you.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-4xl bg-background/95 backdrop-blur-md rounded-3xl p-3 shadow-2xl flex flex-col sm:flex-row items-center gap-2 border border-white/10"
          >
            <div className="flex-1 flex items-center px-6 w-full gap-4 border-b sm:border-b-0 sm:border-r border-border/50 py-3 sm:py-0">
              <MapPin className="text-primary w-5 h-5 shrink-0" />
              <input 
                type="text" 
                placeholder="Search global destinations..." 
                className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/60 text-sm font-medium"
              />
            </div>
            <div className="flex-1 flex items-center px-6 w-full gap-4 py-3 sm:py-0">
              <Building2 className="text-primary w-5 h-5 shrink-0" />
              <select className="w-full bg-transparent border-none outline-none text-foreground appearance-none cursor-pointer font-medium text-sm">
                <option value="">Residential Type</option>
                <option value="villa">Villas & Estates</option>
                <option value="penthouse">Penthouses</option>
                <option value="retreat">Coastal Retreats</option>
              </select>
            </div>
            <Link href="/properties" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-primary-foreground px-10 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-3 group whitespace-nowrap shadow-lg">
                Explore
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8"
          >
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6 text-foreground font-jakarta italic">
                Our Curated <span className="not-italic text-primary">Masterpieces</span>
              </h2>
              <p className="text-muted-foreground/80 text-xl font-medium leading-relaxed">
                Hand-selected residences that represent the pinnacle of global architecture and sustainable luxury.
              </p>
            </div>
            <Link href="/properties" className="group flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.15em] text-primary hover:text-primary-hover transition-colors whitespace-nowrap font-jakarta">
              View Collection
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProperties.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-32 bg-muted/20 border-y border-border/30">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mb-24"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6 font-jakarta">Design Philosophies</h2>
            <p className="text-muted-foreground/80 text-xl font-medium">We organize our acquisitions around the emotional response of the space.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { name: 'Organic Villas', icon: Building2, desc: 'Architecture that flows with the terrain.' },
              { name: 'Urban Sanctuaries', icon: Key, desc: 'Quiet triplexes above the city noise.' },
              { name: 'Brutalist Retreats', icon: HomeIcon, desc: 'Raw honesty in concrete and light.' },
              { name: 'Island Estates', icon: TrendingUp, desc: 'Total immersion in coastal horizons.' },
            ].map((category, idx) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group flex flex-col items-start gap-6"
                >
                  <div className="w-14 h-14 bg-background border border-border/50 rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 group-hover:rotate-6">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2 font-jakarta">{category.name}</h3>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed">{category.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 relative overflow-hidden bg-background border-t border-border/40">
        <div className="absolute inset-0 z-0">
           <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Background Architecture"
            fill
            className="object-cover grayscale opacity-50 dark:opacity-30 transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background z-1" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground mb-10 font-jakarta leading-tight">
              Begin your next <br className="hidden md:block"/>
              <span className="text-primary italic font-light tracking-normal">Chapter.</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/properties" className="w-full sm:w-auto">
                <button className="bg-primary text-primary-foreground hover:opacity-90 px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all shadow-2xl hover:-translate-y-1 w-full font-jakarta">
                  Browse Properties
                </button>
              </Link>
              <Link href="/contact" className="w-full sm:w-auto">
                <button className="bg-foreground text-background hover:bg-primary hover:text-primary-foreground px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all w-full font-jakarta border border-transparent">
                  Concierge Portal
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
