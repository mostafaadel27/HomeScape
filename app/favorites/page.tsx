'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Search } from 'lucide-react';
import { mockProperties } from '@/lib/data';
import { useFavorites } from '@/store/useFavorites';
import { PropertyCard } from '@/components/ui/PropertyCard';

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const favoriteProperties = mockProperties.filter(p => favoriteIds.includes(p.id));

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-muted/30 pt-10 pb-16 border-b border-border mb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Heart className="w-8 h-8 fill-primary" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Saved Homes</h1>
              <p className="text-muted-foreground text-lg flex items-center gap-2">
                {mounted ? favoriteProperties.length : 0} properties
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {mounted && favoriteProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favoriteProperties.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        ) : mounted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24 bg-card rounded-3xl border border-border/50 shadow-sm flex flex-col items-center justify-center"
          >
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
              <Heart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-4">No saved properties yet</h3>
            <p className="text-muted-foreground mb-8 max-w-md">
              Start building your collection of dream homes by clicking the heart icon on any property.
            </p>
            <Link href="/properties">
              <button className="bg-primary hover:bg-primary-hover text-primary-foreground px-8 py-3.5 rounded-full font-bold transition-all shadow-md flex items-center justify-center gap-2">
                Browse Properties
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="text-center py-24">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        )}
      </div>
    </div>
  );
}
