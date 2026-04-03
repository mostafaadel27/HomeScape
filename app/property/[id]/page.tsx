'use client';

import { use, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { Heart, MapPin, BedDouble, Bath, Square, ChevronLeft, CheckCircle2, Phone, Mail } from 'lucide-react';
import { mockProperties } from '@/lib/data';
import { useFavorites } from '@/store/useFavorites';

export default function PropertyDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const property = mockProperties.find(p => p.id === unwrappedParams.id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [mounted, setMounted] = useState(false);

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
    <div className="min-h-screen bg-background pb-24">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4 pb-4">
        <Link href="/properties" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to properties
        </Link>
      </div>

      {/* Gallery Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[50vh] min-h-[400px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-3 row-span-2 relative rounded-3xl overflow-hidden shadow-md group"
          >
            <Image
              src={property.imageUrl}
              alt={property.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
          </motion.div>
          {property.gallery.slice(0, 2).map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: (idx + 1) * 0.1 }}
              className="relative rounded-3xl overflow-hidden hidden md:block shadow-md group"
            >
              <Image
                src={img}
                alt={`${property.title} gallery view ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Header Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <span className="px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full uppercase tracking-wider">
                  {property.type}
                </span>
                <div className="text-3xl md:text-4xl font-bold text-primary">
                  {formatPrice(property.price)}
                </div>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{property.title}</h1>
              <div className="flex items-center text-muted-foreground text-lg gap-2">
                <MapPin className="w-5 h-5" />
                <span>{property.location}</span>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 py-8 border-y border-border"
            >
              <div className="flex flex-col gap-2">
                <span className="text-muted-foreground text-sm flex items-center gap-2"><BedDouble className="w-4 h-4"/> Bedrooms</span>
                <span className="text-2xl font-semibold">{property.bedrooms}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-muted-foreground text-sm flex items-center gap-2"><Bath className="w-4 h-4"/> Bathrooms</span>
                <span className="text-2xl font-semibold">{property.bathrooms}</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-muted-foreground text-sm flex items-center gap-2"><Square className="w-4 h-4"/> Square Feet</span>
                <span className="text-2xl font-semibold">{property.sqft.toLocaleString()}</span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold mb-4">About this home</h2>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                {property.description}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <h2 className="text-2xl font-bold mb-6">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.features.map(feature => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-foreground/90">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar / CTA */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="sticky top-28 bg-card border border-border shadow-2xl rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold mb-2">Interested?</h3>
              <p className="text-muted-foreground mb-8">Get in touch with an agent to schedule a viewing or ask a question.</p>
              
              <div className="flex flex-col gap-4 mb-8">
                <button className="w-full bg-primary hover:bg-primary-hover text-primary-foreground py-4 rounded-xl font-bold transition-all shadow-md flex justify-center items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Contact Agent
                </button>
                <button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground py-4 rounded-xl font-bold transition-all shadow-md flex justify-center items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call (800) 555-0123
                </button>
                
                <button 
                  onClick={() => toggleFavorite(property.id)}
                  className={`w-full py-4 rounded-xl font-bold transition-all border-2 flex justify-center items-center gap-2 ${
                    isLiked 
                      ? 'border-primary text-primary bg-primary/5 hover:bg-primary/10' 
                      : 'border-border text-foreground hover:bg-muted'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-primary' : ''}`} />
                  {isLiked ? 'Saved to Favorites' : 'Save Property'}
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
