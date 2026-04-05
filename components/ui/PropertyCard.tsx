'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, MapPin, BedDouble, Bath, Square } from 'lucide-react';
import { Property } from '@/lib/data';
import { useFavorites } from '@/store/useFavorites';
import { useEffect, useState } from 'react';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const isLiked = mounted ? isFavorite(property.id) : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/property/${property.id}`} className="block w-full h-full relative">
          <motion.div 
            layoutId={`property-image-${property.id}`}
            className="w-full h-full"
            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
          >
            <Image
              src={property.imageUrl}
              alt={`${property.title} - Main View`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </motion.div>
        </Link>
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <span className="px-3 py-1 bg-background/80 backdrop-blur-md text-foreground text-xs font-semibold rounded-full uppercase tracking-wider">
            {property.type}
          </span>
          {property.featured && (
            <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full uppercase tracking-wider shadow-sm">
              Featured
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(property.id);
          }}
          className="absolute top-4 right-4 z-10 p-2.5 bg-background/80 backdrop-blur-md hover:bg-background rounded-full transition-colors shadow-sm"
          aria-label="Toggle Favorite"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isLiked ? 'fill-primary text-primary' : 'text-foreground'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6 gap-4">
        <div>
          <div className="text-2xl font-extrabold text-primary mb-1 tracking-tight font-jakarta">
            {formatPrice(property.price)}
          </div>
          <Link href={`/property/${property.id}`} className="block group/title">
            <h3 className="font-bold text-xl text-foreground hover:text-primary transition-all duration-300 line-clamp-1 font-jakarta tracking-tight">
              {property.title}
            </h3>
          </Link>
          <div className="flex items-center text-muted-foreground/80 text-sm mt-2 gap-1.5 font-medium">
            <MapPin className="w-4 h-4 shrink-0 text-primary/60" />
            <span className="truncate">{property.location}</span>
          </div>
        </div>

        <div className="mt-auto pt-5 border-t border-border/50 flex justify-between items-center text-[13px] font-semibold text-foreground/70 uppercase tracking-wider">
          <div className="flex items-center gap-2 group/icon" aria-label={`${property.bedrooms} Bedrooms`}>
            <div className="p-1.5 rounded-lg bg-muted group-hover/icon:bg-primary/10 group-hover/icon:text-primary transition-colors">
              <BedDouble className="w-4 h-4" />
            </div>
            <span>{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-2 group/icon" aria-label={`${property.bathrooms} Bathrooms`}>
            <div className="p-1.5 rounded-lg bg-muted group-hover/icon:bg-primary/10 group-hover/icon:text-primary transition-colors">
              <Bath className="w-4 h-4" />
            </div>
            <span>{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-2 group/icon" aria-label={`${property.sqft} Square Feet`}>
            <div className="p-1.5 rounded-lg bg-muted group-hover/icon:bg-primary/10 group-hover/icon:text-primary transition-colors">
              <Square className="w-4 h-4" />
            </div>
            <span>{property.sqft.toLocaleString()} <span className="text-[10px] opacity-60">SQFT</span></span>
          </div>
        </div>
      </div>

    </motion.div>
  );
}
