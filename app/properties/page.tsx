'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { mockProperties, ArchitecturalStyle } from '@/lib/data';
import { PropertyCard } from '@/components/ui/PropertyCard';

export default function PropertiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState<ArchitecturalStyle | 'All'>('All');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const types = ['All', 'House', 'Villa', 'Penthouse', 'Apartment'];
  const styles: (ArchitecturalStyle | 'All')[] = ['All', 'Brutalist', 'Minimalist', 'Restoration', 'Organic', 'Traditional', 'High-Tech'];
  const amenities = ['Pool', 'Gym', 'Smart Home', 'Wine Cellar', 'Sauna', 'Sustainable'];

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const filteredProperties = useMemo(() => {
    return mockProperties.filter(p => {
      const matchesSearch = p.location.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'All' || p.type === selectedType;
      const matchesStyle = selectedStyle === 'All' || p.style === selectedStyle;
      const matchesAmenities = selectedAmenities.length === 0 || 
                               selectedAmenities.every(a => p.amenities.includes(a));
      
      return matchesSearch && matchesType && matchesStyle && matchesAmenities;
    });
  }, [searchQuery, selectedType, selectedStyle, selectedAmenities]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/10 pt-16 pb-28 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block font-jakarta">
              Explore our Portfolio
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 font-jakarta">
              Find your <span className="text-primary italic font-light">Sanctuary.</span>
            </h1>
            <p className="text-muted-foreground/80 text-xl max-w-2xl font-medium leading-relaxed">
              Precision-filtered residences across the world's most evocative landscapes.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 -mt-16 mb-32">
        {/* Advanced Filters Card */}
        <div className="bg-card/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-6 md:p-8 mb-16 z-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Search & Type */}
            <div className="lg:col-span-4 space-y-6">
              <div className="relative group">
                <Search className="w-5 h-5 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Location or Property Name..." 
                  className="w-full pl-12 pr-4 py-4 bg-muted/50 rounded-2xl border border-transparent focus:border-primary/20 focus:bg-background outline-none transition-all font-medium text-sm"
                />
              </div>
              
              <div className="space-y-3">
                <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground px-1 font-jakarta">Property Type</label>
                <div className="flex flex-wrap gap-2">
                  {types.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        selectedType === type 
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' 
                          : 'bg-muted hover:bg-border text-foreground hover:scale-105'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Styles */}
            <div className="lg:col-span-4 space-y-3">
              <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground px-1 font-jakarta">Architectural Style</label>
              <div className="grid grid-cols-2 gap-2">
                {styles.map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`px-4 py-2.5 rounded-xl text-left text-xs font-bold transition-all border ${
                      selectedStyle === style 
                        ? 'bg-primary/5 border-primary/40 text-primary' 
                        : 'bg-transparent border-border/50 text-foreground/60 hover:border-primary/20 hover:text-foreground'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="lg:col-span-4 space-y-3">
              <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground px-1 font-jakarta">Must-have Amenities</label>
              <div className="flex flex-wrap gap-2">
                {amenities.map((amenity) => (
                  <button
                    key={amenity}
                    onClick={() => toggleAmenity(amenity)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border ${
                      selectedAmenities.includes(amenity)
                        ? 'bg-primary text-primary-foreground border-primary shadow-md'
                        : 'bg-transparent border-border/50 text-foreground/60 hover:border-primary/30'
                    }`}
                  >
                    {amenity}
                  </button>
                ))}
              </div>
              
              {(searchQuery || selectedType !== 'All' || selectedStyle !== 'All' || selectedAmenities.length > 0) && (
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedType('All');
                    setSelectedStyle('All');
                    setSelectedAmenities([]);
                  }}
                  className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary hover:underline"
                >
                  <X className="w-3 h-3" /> Clear All Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-10 flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">
            Showing <span className="text-foreground font-bold">{filteredProperties.length}</span> curated results
          </p>
        </div>

        {/* Results Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProperties.map((property, idx) => (
                <PropertyCard key={property.id} property={property} index={idx} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-32 text-center bg-card/30 rounded-[3rem] border-2 border-dashed border-border/50 max-w-4xl mx-auto"
          >
            <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center text-muted-foreground mx-auto mb-10 border border-border/50">
              <Search className="w-10 h-10 opacity-40" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tighter font-jakarta uppercase tracking-[0.1em] mb-4">No Collections Match</h2>
            <p className="text-xl text-muted-foreground max-w-lg mx-auto mb-12 font-medium leading-relaxed px-6">
              Your current selection criteria are highly exclusive. We suggest widening your architectural horizon.
            </p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedType('All');
                setSelectedStyle('All');
                setSelectedAmenities([]);
              }}
              className="bg-primary text-primary-foreground hover:bg-primary-hover px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all transform hover:-translate-y-1 shadow-2xl font-jakarta"
            >
              Clear All Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

