
// FIX: Add React import to resolve 'Cannot find namespace React' error.
import React from 'react';

export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
}

export interface Destination {
  id: number;
  name: string;
  country: string;
  image: string; // Main card image
  images: string[]; // Gallery images
  description: string;
  overview: string;
  highlights: string[];
  itinerary: ItineraryItem[];
  price: number;
  continent: 'Europe' | 'Asia' | 'North America' | 'South America' | 'Africa' | 'Oceania';
  travelType: 'Adventure' | 'Relaxation' | 'Cultural' | 'Luxury';
}

export interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  image: string;
  excerpt: string;
  category: string;
  content: string; // Full content for the blog post detail page
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  quote: string;
  avatar: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}