'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, MapPin, ArrowRight, Building2, Home as HomeIcon, Key, TrendingUp } from 'lucide-react';
import { mockProperties } from '@/lib/data';
import { PropertyCard } from '@/components/ui/PropertyCard';

export default function Home() {
  const featuredProperties = mockProperties.filter(p => p.featured).slice(0, 3);
  
  const categories = [
    { name: 'Luxury Villas', icon: Building2, count: '124' },
    { name: 'Family Homes', icon: HomeIcon, count: '312' },
    { name: 'Modern Penthouses', icon: Key, count: '64' },
    { name: 'Investment', icon: TrendingUp, count: '89' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Beautiful modern home"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background flex" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col items-center text-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 text-sm font-medium tracking-wide shadow-xl mb-6 inline-block">
              Premium Real Estate Platform
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
              Find a home that <br className="hidden md:block"/>
              reflects your <span className="text-primary italic font-light">style</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light mb-10 max-w-2xl mx-auto">
              Discover stunning properties in breathtaking locations. Experience real estate with unparalleled elegance and simplicity.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-4xl bg-background rounded-3xl sm:rounded-full p-2.5 shadow-2xl flex flex-col sm:flex-row items-center gap-2"
          >
            <div className="flex-1 flex items-center px-4 md:px-6 w-full gap-3 border-b sm:border-b-0 sm:border-r border-border pb-3 sm:pb-0">
              <MapPin className="text-primary w-5 h-5 shrink-0" />
              <input 
                type="text" 
                placeholder="Where do you want to live?" 
                className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground placeholder:font-light"
              />
            </div>
            <div className="flex-1 flex items-center px-4 md:px-6 w-full gap-3 py-2 sm:py-0">
              <HomeIcon className="text-primary w-5 h-5 shrink-0" />
              <select className="w-full bg-transparent border-none outline-none text-foreground appearance-none cursor-pointer">
                <option value="">Property Type</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="apartment">Apartment</option>
              </select>
            </div>
            <Link href="/properties" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-primary-foreground px-8 py-3.5 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 group whitespace-nowrap shadow-sm hover:shadow-md">
                Search
                <Search className="w-4 h-4 transition-transform group-hover:scale-110" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground">Featured exclusive properties</h2>
              <p className="text-muted-foreground text-lg font-light">Explore our handpicked selection of premium estates tailored for modern luxury living.</p>
            </div>
            <Link href="/properties" className="group flex items-center gap-2 text-primary font-medium hover:text-primary-hover transition-colors whitespace-nowrap">
              View all properties
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Explore by category</h2>
            <p className="text-muted-foreground font-light max-w-xl mx-auto">Find exactly what you're looking for by browsing our specialized property categories.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, idx) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-card p-6 md:p-8 rounded-2xl border border-border/50 text-center flex flex-col items-center gap-5 cursor-pointer shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{category.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{category.count} properties</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-900 z-0" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] mix-blend-overlay opacity-20 bg-cover bg-center" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 drop-shadow-sm">Ready to find your dream home?</h2>
            <p className="text-white/90 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto drop-shadow-sm">
              Join thousands of satisfied homeowners who found their perfect match through our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/properties">
                <button className="bg-white text-primary hover:bg-neutral-100 px-8 py-4 rounded-full font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto">
                  Browse Properties
                </button>
              </Link>
              <button className="bg-transparent border border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full font-medium transition-all w-full sm:w-auto">
                Contact an Agent
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
