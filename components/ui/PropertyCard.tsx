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
        <Link href={`/property/${property.id}`} className="block w-full h-full">
          <Image
            src={property.imageUrl}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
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
      <div className="flex flex-col flex-grow p-5 gap-4">
        <div>
          <div className="text-2xl font-bold text-primary mb-1">
            {formatPrice(property.price)}
          </div>
          <Link href={`/property/${property.id}`} className="block">
            <h3 className="font-semibold text-lg hover:text-primary transition-colors line-clamp-1">
              {property.title}
            </h3>
          </Link>
          <div className="flex items-center text-muted-foreground text-sm mt-1.5 gap-1.5">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-border/50 flex justify-between items-center text-sm text-foreground/80">
          <div className="flex items-center gap-1.5" title="Bedrooms">
            <BedDouble className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1.5" title="Bathrooms">
            <Bath className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-1.5" title="Square Feet">
            <Square className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">{property.sqft.toLocaleString()} <span className="text-xs text-muted-foreground font-normal">sqft</span></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
