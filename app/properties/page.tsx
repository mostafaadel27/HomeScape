'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Search } from 'lucide-react';
import { mockProperties } from '@/lib/data';
import { PropertyCard } from '@/components/ui/PropertyCard';

export default function PropertiesPage() {
  const [filter, setFilter] = useState('All');
  
  const types = ['All', 'House', 'Villa', 'Penthouse', 'Apartment'];

  const filteredProperties = filter === 'All' 
    ? mockProperties 
    : mockProperties.filter(p => p.type === filter);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 pt-10 pb-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Find your next property</h1>
            <p className="text-muted-foreground text-lg max-w-2xl font-light">
              Browse our exclusive collection of premium real estate options tailored for the modern lifestyle.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 -mt-10 mb-24">
        {/* Filters and Search */}
        <div className="bg-card rounded-2xl shadow-xl border border-border/50 p-4 mb-12 flex flex-col md:flex-row gap-4 justify-between items-center z-10 relative">
          <div className="flex w-full md:w-auto overflow-x-auto pb-2 md:pb-0 gap-2 items-center hide-scrollbar">
            <SlidersHorizontal className="w-5 h-5 text-muted-foreground mr-2 shrink-0" />
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                  filter === type 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'bg-muted hover:bg-border text-foreground'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          
          <div className="w-full md:w-auto flex relative items-center">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3" />
            <input 
              type="text" 
              placeholder="Search by location..." 
              className="w-full md:w-64 pl-10 pr-4 py-2 bg-muted rounded-full border-none outline-none focus:ring-2 focus:ring-primary/20 text-sm"
            />
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, idx) => (
            <PropertyCard key={property.id} property={property} index={idx} />
          ))}
        </div>
        
        {filteredProperties.length === 0 && (
          <div className="text-center py-24">
            <h3 className="text-2xl font-semibold mb-2">No properties found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
