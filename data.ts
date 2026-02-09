
import { Destination, BlogPost, Testimonial, TeamMember, Service } from './types';
import { PlaneIcon, HotelIcon, PackageIcon, VisaIcon, ShieldCheckIcon, MapPinIcon, CompassIcon } from './components/IconComponents';
import React from 'react';

export const destinations: Destination[] = [
  { id: 1, name: 'Paris', country: 'France', image: 'https://picsum.photos/seed/paris/800/600', description: 'The city of love, lights, and art.', price: 1200, continent: 'Europe', travelType: 'Cultural' },
  { id: 2, name: 'Kyoto', country: 'Japan', image: 'https://picsum.photos/seed/kyoto/800/600', description: 'Experience ancient temples and serene gardens.', price: 1800, continent: 'Asia', travelType: 'Cultural' },
  { id: 3, name: 'Santorini', country: 'Greece', image: 'https://picsum.photos/seed/santorini/800/600', description: 'Breathtaking sunsets over the Aegean Sea.', price: 1500, continent: 'Europe', travelType: 'Relaxation' },
  { id: 4, name: 'Machu Picchu', country: 'Peru', image: 'https://picsum.photos/seed/peru/800/600', description: 'Hike the ancient Inca trail to the lost city.', price: 2200, continent: 'South America', travelType: 'Adventure' },
  { id: 5, name: 'Bora Bora', country: 'French Polynesia', image: 'https://picsum.photos/seed/borabora/800/600', description: 'Overwater bungalows in a turquoise lagoon.', price: 3500, continent: 'Oceania', travelType: 'Luxury' },
  { id: 6, name: 'Serengeti', country: 'Tanzania', image: 'https://picsum.photos/seed/serengeti/800/600', description: 'Witness the great wildebeest migration.', price: 3000, continent: 'Africa', travelType: 'Adventure' },
];

export const blogPosts: BlogPost[] = [
    { id: 1, title: 'Top 10 Hidden Gems in Europe', author: 'Jane Doe', date: 'October 26, 2023', image: 'https://picsum.photos/seed/blog1/800/600', excerpt: 'Discover stunning locations off the beaten path in Europe this summer.', category: 'Travel Tips' },
    { id: 2, title: 'A Culinary Journey Through Southeast Asia', author: 'John Smith', date: 'October 22, 2023', image: 'https://picsum.photos/seed/blog2/800/600', excerpt: 'From street food to fine dining, explore the flavors of Asia.', category: 'Food & Travel' },
    { id: 3, title: 'Packing Essentials for an Adventure Trip', author: 'Emily White', date: 'October 15, 2023', image: 'https://picsum.photos/seed/blog3/800/600', excerpt: 'Never forget these crucial items for your next adventure.', category: 'Guides' },
];

export const testimonials: Testimonial[] = [
    { id: 1, name: 'Sarah L.', location: 'New York, USA', quote: 'WorldClass planned the trip of a lifetime for our family. Every detail was perfect, from the flights to the tours. Unforgettable!', avatar: 'https://picsum.photos/seed/avatar1/100/100' },
    { id: 2, name: 'Kenji T.', location: 'Tokyo, Japan', quote: 'The team was incredibly knowledgeable and helped us navigate a complex itinerary with ease. Truly world-class service.', avatar: 'https://picsum.photos/seed/avatar2/100/100' },
    { id: 3, name: 'Isabelle M.', location: 'Paris, France', quote: 'Our honeymoon in the Maldives was a dream come true, thanks to WorldClass. The resort they recommended was pure paradise.', avatar: 'https://picsum.photos/seed/avatar3/100/100' },
];

export const teamMembers: TeamMember[] = [
    { id: 1, name: 'Alexander Hamilton', role: 'Founder & CEO', image: 'https://picsum.photos/seed/team1/400/400' },
    { id: 2, name: 'Olivia Chen', role: 'Head of Operations', image: 'https://picsum.photos/seed/team2/400/400' },
    { id: 3, name: 'Benjamin Carter', role: 'Lead Travel Consultant', image: 'https://picsum.photos/seed/team3/400/400' },
    { id: 4, name: 'Sophia Rodriguez', role: 'Marketing Director', image: 'https://picsum.photos/seed/team4/400/400' },
];

export const services: Service[] = [
    { id: 1, title: 'Flight Booking', description: 'Access to the best fares and routes worldwide with our expert booking partners.', icon: React.createElement(PlaneIcon, { className: "w-8 h-8 text-secondary" })},
    { id: 2, title: 'Hotel Reservation', description: 'Handpicked selection of luxury hotels, boutique stays, and unique accommodations.', icon: React.createElement(HotelIcon, { className: "w-8 h-8 text-secondary" }) },
    { id: 3, title: 'Tour Packages', description: 'Curated tour packages that offer immersive cultural experiences and adventures.', icon: React.createElement(PackageIcon, { className: "w-8 h-8 text-secondary" }) },
    { id: 4, title: 'Visa Assistance', description: 'Streamlined and reliable visa processing support for a hassle-free journey.', icon: React.createElement(VisaIcon, { className: "w-8 h-8 text-secondary" }) },
    { id: 5, title: 'Travel Insurance', description: 'Comprehensive travel insurance plans to ensure your peace of mind on the go.', icon: React.createElement(ShieldCheckIcon, { className: "w-8 h-8 text-secondary" }) },
    { id: 6, title: 'Custom Itinerary', description: 'Bespoke travel planning tailored to your unique interests, preferences, and budget.', icon: React.createElement(CompassIcon, { className: "w-8 h-8 text-secondary" }) },
];
