'use client';

import { use, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Heart, 
  MapPin, 
  BedDouble, 
  Bath, 
  Square, 
  ChevronLeft, 
  Check, 
  ArrowRight, 
  X, 
  ShieldCheck 
} from 'lucide-react';
import { mockProperties } from '@/lib/data';
import { useFavorites } from '@/store/useFavorites';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { useRef } from 'react';

export default function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const property = mockProperties.find(p => p.id === unwrappedParams.id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [mounted, setMounted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!property) {
    notFound();
  }

  const isLiked = mounted ? isFavorite(property.id) : false;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-background pb-32" ref={containerRef}>
      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-2xl flex items-center justify-center p-4"
          >
            <button className="absolute top-8 right-8 p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all text-foreground">
              <X className="w-6 h-6" />
            </button>
            <motion.div 
              layoutId={`gallery-${selectedImage}`}
              className="relative w-full max-w-6xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image 
                src={selectedImage} 
                alt="Property Detail" 
                fill 
                className="object-cover" 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-12">
        <Link 
          href="/properties" 
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary hover:translate-x-[-4px] transition-transform font-jakarta mb-10"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to collection
        </Link>

        {/* Hero Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-20 h-[60vh] min-h-[500px]">
          <motion.div 
            className="lg:col-span-3 relative rounded-3xl overflow-hidden cursor-zoom-in group border border-border/50 h-full"
            onClick={() => setSelectedImage(property.imageUrl)}
            layoutId={`property-image-${property.id}`}
            style={{ y }}
            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
          >
            <Image 
              src={property.imageUrl} 
              alt={`${property.title} - Architectural View`} 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105" 
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
              <p className="text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                Expand Horizon <ArrowRight className="w-4 h-4" />
              </p>
            </div>
          </motion.div>
          <div className="hidden lg:flex flex-col gap-4 h-full">
            {property.gallery.slice(0, 2).map((img, idx) => (
              <motion.div 
                key={idx} 
                className="flex-1 relative rounded-2xl overflow-hidden cursor-zoom-in group border border-border/50"
                onClick={() => setSelectedImage(img)}
                layoutId={`gallery-${img}`}
              >
                <Image 
                  src={img} 
                  alt="Gallery" 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-16">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-widest border border-primary/20 font-jakarta">
                  {property.type}
                </span>
                <span className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-[10px] font-extrabold uppercase tracking-widest border border-border/50 font-jakarta">
                  {property.style}
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 font-jakarta leading-[1] text-foreground">
                {property.title}
              </h1>
              <div className="flex items-center text-muted-foreground/80 text-xl gap-2 font-medium">
                <MapPin className="text-primary w-5 h-5 shrink-0" />
                {property.location}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-10 py-12 border-y border-border/40">
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-jakarta">Bedrooms</p>
                <div className="flex items-center gap-3 text-3xl font-bold font-jakarta">
                  <BedDouble className="w-6 h-6 text-primary" /> {property.bedrooms}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-jakarta">Bathrooms</p>
                <div className="flex items-center gap-3 text-3xl font-bold font-jakarta">
                  <Bath className="w-6 h-6 text-primary" /> {property.bathrooms}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground font-jakarta">Surface Area</p>
                <div className="flex items-center gap-3 text-3xl font-bold font-jakarta">
                  <Square className="w-6 h-6 text-primary" /> {property.sqft.toLocaleString()} <span className="text-xs font-medium text-muted-foreground">SQFT</span>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-4xl font-extrabold tracking-tighter font-jakarta italic text-foreground">Architectural <span className="text-primary">Narrative</span></h2>
              <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                {property.description}
              </p>
            </div>

            <div className="space-y-10">
              <h2 className="text-2xl font-extrabold tracking-tighter font-jakarta uppercase tracking-widest text-foreground/40 text-center">Curated Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {property.amenities.map((item) => (
                  <div key={item} className="flex items-center gap-4 p-5 rounded-2xl bg-muted/30 border border-border/40 hover:border-primary/20 transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center text-primary shadow-sm border border-border/50 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Check className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-[13px] uppercase tracking-[0.1em] text-foreground/80 font-jakarta">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Inquiry Card */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="sticky top-32 bg-card rounded-[2.5rem] p-10 border border-border shadow-2xl space-y-10"
            >
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground mb-2 font-jakarta">Private Listing Price</p>
                <div className="text-5xl font-extrabold text-foreground tracking-tighter font-jakarta">
                   {formatPrice(property.price)}
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-primary rounded-full" />
                  <h3 className="font-extrabold text-xl font-jakarta">Inquire Concierge</h3>
                </div>
                
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">Full Name</label>
                    <input type="text" className="w-full bg-muted/40 border border-border/50 rounded-2xl px-5 py-4 outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold font-jakarta" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">Private Email</label>
                    <input type="email" className="w-full bg-muted/40 border border-border/50 rounded-2xl px-5 py-4 outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold font-jakarta" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-1">Confidential Note</label>
                    <textarea className="w-full bg-muted/40 border border-border/50 rounded-2xl px-5 py-4 outline-none focus:border-primary/40 focus:ring-4 focus:ring-primary/5 transition-all text-sm font-bold font-jakarta h-36 resize-none" placeholder="I'm interested in a private viewing..."></textarea>
                  </div>

                  <button className="w-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground py-6 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-[10px] transition-all transform hover:-translate-y-1 shadow-2xl flex items-center justify-center gap-3 group font-jakarta mt-8">
                    Submit Request
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                  </button>
                  
                  <div className="pt-4 flex items-center justify-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    Whitelisted Privacy Enabled
                  </div>
                </form>

                <div className="pt-8 border-t border-border/50 flex flex-col gap-4">
                  <button 
                    onClick={() => toggleFavorite(property.id)}
                    className={`w-full py-4 rounded-2xl font-bold transition-all border-2 flex justify-center items-center gap-3 text-[11px] uppercase tracking-widest ${
                      isLiked 
                        ? 'border-primary text-primary bg-primary/5 hover:bg-primary/10' 
                        : 'border-border/50 text-foreground/40 hover:text-foreground hover:border-foreground'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-primary' : ''}`} />
                    {isLiked ? 'Awaiting Shortlist' : 'Add to Collection'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Related Properties */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-32 border-t border-border/40">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tighter font-jakarta italic mb-4">Rare Architectural <span className="text-primary not-italic">Editions</span></h2>
            <p className="text-muted-foreground font-medium">Continue your journey through our most exclusive collections.</p>
          </div>
          <Link href="/properties" className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:text-primary-hover transition-colors font-jakarta">
            Explore All Collection
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {mockProperties
            .filter(p => p.id !== property.id)
            .slice(0, 3)
            .map((p, idx) => (
              <PropertyCard key={p.id} property={p} index={idx} />
            ))}
        </div>
      </section>
    </div>
  );
}

