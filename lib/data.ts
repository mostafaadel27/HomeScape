export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl: string;
  gallery: string[];
  features: string[];
  featured?: boolean;
}

export const mockProperties: Property[] = [
  {
    id: "prop-1",
    title: "Modern Glass Villa",
    description: "A stunning modern villa featuring floor-to-ceiling windows, an infinity pool, and panoramic ocean views. Built for luxurious living and entertaining.",
    price: 3250000,
    location: "Beverly Hills, CA",
    type: "Villa",
    bedrooms: 5,
    bathrooms: 6,
    sqft: 4500,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Infinity Pool", "Smart Home System", "Wine Cellar", "Home Theater"],
    featured: true
  },
  {
    id: "prop-2",
    title: "Luxury Penthouse Suite",
    description: "Experience skyline views from this spectacular penthouse in the heart of the city. Features premium finishes, a private terrace, and 24/7 concierge service.",
    price: 1850000,
    location: "Manhattan, NY",
    type: "Penthouse",
    bedrooms: 3,
    bathrooms: 3.5,
    sqft: 2800,
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Private Terrace", "Concierge", "Fitness Center", "Valet Parking"],
    featured: true
  },
  {
    id: "prop-3",
    title: "Lakefront Smart Home",
    description: "Peaceful contemporary home directly on the lake. Equipped with the latest smart home technology and a private dock.",
    price: 950000,
    location: "Austin, TX",
    type: "House",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3200,
    imageUrl: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Private Dock", "Solar Panels", "Outdoor Kitchen", "Lake Views"],
    featured: true
  },
  {
    id: "prop-4",
    title: "Minimalist Loft",
    description: "Industrial-chic loft with exposed brick walls, 15-foot ceilings, and enormous windows letting in abundant natural light.",
    price: 720000,
    location: "Chicago, IL",
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    imageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Exposed Brick", "Chef's Kitchen", "Rooftop Access", "In-unit Laundry"]
  },
  {
    id: "prop-5",
    title: "Suburban Family Oasis",
    description: "Beautifully renovated family home situated on a cul-de-sac. Features a large backyard, newly redone kitchen, and spacious living areas.",
    price: 840000,
    location: "Denver, CO",
    type: "House",
    bedrooms: 5,
    bathrooms: 4,
    sqft: 3600,
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Cul-de-sac", "Finished Basement", "Three-car Garage", "Fenced Yard"]
  },
  {
    id: "prop-6",
    title: "Coastal Retreat",
    description: "Step right out onto the sand from this stunning beachfront property. Designed to perfectly capture the essence of coastal living.",
    price: 2150000,
    location: "Malibu, CA",
    type: "Villa",
    bedrooms: 4,
    bathrooms: 3.5,
    sqft: 2900,
    imageUrl: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    features: ["Oceanfront", "Private Beach Access", "Outdoor Shower", "Wraparound Deck"]
  }
];
