export type ArchitecturalStyle = 'Brutalist' | 'Minimalist' | 'Restoration' | 'Organic' | 'Traditional' | 'High-Tech';

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
  style: ArchitecturalStyle;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl: string;
  gallery: string[];
  features: string[];
  amenities: string[];
  featured?: boolean;
}

export const mockProperties: Property[] = [
  {
    id: "prop-1",
    title: "The Glass Observance",
    description: "Perched on the rugged cliffs of the Amalfi Coast, this brutalist-inspired villa merges raw concrete with vast glass expanses. Designed for those who seek solitude without sacrificing the horizon.",
    price: 4850000,
    location: "Positano, Italy",
    type: "Villa",
    style: "Brutalist",
    bedrooms: 4,
    bathrooms: 4.5,
    sqft: 5200,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Cliffside Infinity Pool", "Private Funicular Access", "Hidden Wine Cave", "Solar-Glass Walls"],
    amenities: ["Pool", "Wine Cellar", "Terrace", "Smart Home"],
    featured: true
  },
  {
    id: "prop-2",
    title: "Celestial Heights",
    description: "A triplex sanctuary floating above the historic architecture of London. This residence features a private botanical rooftop and views that stretch to the North Sea on clear mornings.",
    price: 12400000,
    location: "Mayfair, London",
    type: "Penthouse",
    style: "Minimalist",
    bedrooms: 5,
    bathrooms: 5,
    sqft: 6400,
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Private Sky-Garden", "24/7 White-Glove Service", "Biometric Vault", "Heated Terrace"],
    amenities: ["Concierge", "Rooftop Garden", "Vault", "Gym"],
    featured: true
  },
  {
    id: "prop-3",
    title: "Kyoto Zen House",
    description: "A masterwork of timber and light. This modern Machiya restoration respects centuries of tradition while integrating state-of-the-art climate control and a soundproof meditation dojo.",
    price: 2100000,
    location: "Gion District, Kyoto",
    type: "House",
    style: "Restoration",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2100,
    imageUrl: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Indoor Rock Garden", "Traditional Tea Room", "Smart Shoji Screens", "Onsen-style Bath"],
    amenities: ["Meditation Room", "Smart Controls", "Traditional Bath", "Garden"],
    featured: true
  },
  {
    id: "prop-4",
    title: "The Industrial Organ",
    description: "An artist's loft carved out of a 19th-century pipe factory. Original cast-iron columns meet polished resin floors in a space where sound and light travel without obstruction.",
    price: 1550000,
    location: "Berlin Mitte",
    type: "Apartment",
    style: "High-Tech",
    bedrooms: 1,
    bathrooms: 2,
    sqft: 2400,
    imageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["15-foot Ceilings", "Sound-insulated Home Studio", "Freight Elevator Entrance", "Private Gallery Space"],
    amenities: ["Studio", "Elevator", "Gallery", "Smart Sound"],
  },
  {
    id: "prop-5",
    title: "Nordic Pine Estate",
    description: "A cantilevered wooden masterpiece hidden within the Swedish archipelago. Sustinent by geothermal energy and designed to age gracefully alongside the surrounding forest.",
    price: 3400000,
    location: "Stockholm Archipelago",
    type: "House",
    style: "Organic",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3800,
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Zero-emission Geothermal", "Custom Finnish Sauna", "Floor-to-ceiling Pine Joinery", "Private Jetty"],
    amenities: ["Sauna", "Geothermal", "Jetty", "Sustainable"],
  },
  {
    id: "prop-6",
    title: "Elysian Dunes",
    description: "A desert oasis that redefines high-end sustainability. This villa disappears into the dunes, offering total privacy and a climate-controlled interior even in the peak of summer.",
    price: 5200000,
    location: "Palm Jumeirah, Dubai",
    type: "Villa",
    style: "Minimalist",
    bedrooms: 6,
    bathrooms: 7,
    sqft: 8500,
    imageUrl: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Underwater Observation Deck", "Desalination System", "Sand-filtration Pool", "Smart-tinting Windows"],
    amenities: ["Pool", "Smart Glass", "Security", "Helipad"],
  }
];


