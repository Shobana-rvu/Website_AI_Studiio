
import { Destination, BlogPost, Testimonial, TeamMember, Service } from './types';
import { PlaneIcon, HotelIcon, PackageIcon, VisaIcon, ShieldCheckIcon, MapPinIcon, CompassIcon } from './components/IconComponents';
import React from 'react';

export const destinations: Destination[] = [
  {
    id: 1, name: 'Paris', country: 'France', image: 'https://picsum.photos/seed/paris/800/600',
    images: ['https://picsum.photos/seed/paris1/1200/800', 'https://picsum.photos/seed/paris2/1200/800', 'https://picsum.photos/seed/paris3/1200/800', 'https://picsum.photos/seed/paris4/1200/800'],
    description: 'The city of love, lights, and art.',
    overview: 'Paris, France\'s capital, is a global center for art, fashion, and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine. Landmarks like the Eiffel Tower and the Louvre Museum are world-renowned.',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Montmartre', 'Seine River Cruise'],
    itinerary: [
      { day: 1, title: 'Arrival and Eiffel Tower', description: 'Arrive in Paris, check into your hotel, and spend the evening admiring the iconic Eiffel Tower light show.' },
      { day: 2, title: 'Art and History', description: 'Visit the Louvre Museum to see the Mona Lisa, then explore the historic Notre-Dame Cathedral.' },
      { day: 3, title: 'Bohemian Paris', description: 'Wander through the charming streets of Montmartre, visit the Sacré-Cœur Basilica, and enjoy a traditional French dinner.' },
    ],
    price: 1200, continent: 'Europe', travelType: 'Cultural'
  },
  {
    id: 2, name: 'Kyoto', country: 'Japan', image: 'https://picsum.photos/seed/kyoto/800/600',
    images: ['https://picsum.photos/seed/kyoto1/1200/800', 'https://picsum.photos/seed/kyoto2/1200/800', 'https://picsum.photos/seed/kyoto3/1200/800', 'https://picsum.photos/seed/kyoto4/1200/800'],
    description: 'Experience ancient temples and serene gardens.',
    overview: 'Kyoto, once the capital of Japan, is a city on the island of Honshu. It\'s famous for its numerous classical Buddhist temples, as well as gardens, imperial palaces, Shinto shrines and traditional wooden houses.',
    highlights: ['Kinkaku-ji (Golden Pavilion)', 'Fushimi Inari Shrine', 'Arashiyama Bamboo Grove', 'Gion District', 'Kiyomizu-dera Temple'],
    itinerary: [
        { day: 1, title: 'Arrival in Kyoto', description: 'Arrive and check in. Take a leisurely walk through the historic Gion district, Japan\'s famous geisha district.' },
        { day: 2, title: 'Temples and Shrines', description: 'Visit the stunning Kinkaku-ji (Golden Pavilion) and the iconic Fushimi Inari Shrine with its thousands of red torii gates.' },
        { day: 3, title: 'Nature and Serenity', description: 'Explore the tranquil Arashiyama Bamboo Grove and visit the Tenryu-ji Temple. Enjoy a relaxing boat ride on the Hozugawa River.' },
    ],
    price: 1800, continent: 'Asia', travelType: 'Cultural'
  },
  {
    id: 3, name: 'Santorini', country: 'Greece', image: 'https://picsum.photos/seed/santorini/800/600',
    images: ['https://picsum.photos/seed/santorini1/1200/800', 'https://picsum.photos/seed/santorini2/1200/800', 'https://picsum.photos/seed/santorini3/1200/800', 'https://picsum.photos/seed/santorini4/1200/800'],
    description: 'Breathtaking sunsets over the Aegean Sea.',
    overview: 'Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape. The whitewashed, cubiform houses of its 2 principal towns, Fira and Oia, cling to cliffs above an underwater caldera (crater).',
    highlights: ['Oia Sunset', 'Caldera Cruise', 'Red Beach', 'Akrotiri Archaeological Site', 'Wine Tasting'],
    itinerary: [
        { day: 1, title: 'Arrival in Paradise', description: 'Arrive in Santorini, transfer to your cliffside hotel. Witness your first breathtaking sunset in the village of Oia.' },
        { day: 2, title: 'Volcanic Wonders', description: 'Take a boat tour of the caldera, hike the volcano, swim in the hot springs, and visit the nearby island of Thirassia.' },
        { day: 3, title: 'Beaches and History', description: 'Explore the unique Red Beach and Black Beach. In the afternoon, visit the ancient Minoan ruins at Akrotiri.' },
    ],
    price: 1500, continent: 'Europe', travelType: 'Relaxation'
  },
  {
    id: 4, name: 'Machu Picchu', country: 'Peru', image: 'https://picsum.photos/seed/peru/800/600',
    images: ['https://picsum.photos/seed/peru1/1200/800', 'https://picsum.photos/seed/peru2/1200/800', 'https://picsum.photos/seed/peru3/1200/800', 'https://picsum.photos/seed/peru4/1200/800'],
    description: 'Hike the ancient Inca trail to the lost city.',
    overview: 'Machu Picchu is an Incan citadel set high in the Andes Mountains in Peru, above the Urubamba River valley. Built in the 15th century and later abandoned, it’s renowned for its sophisticated dry-stone walls that fuse huge blocks without the use of mortar, intriguing buildings that play on astronomical alignments and panoramic views.',
    highlights: ['Inca Trail', 'Sun Gate (Inti Punku)', 'Temple of the Sun', 'Huayna Picchu Mountain', 'Aguas Calientes'],
    itinerary: [
        { day: 1, title: 'Journey to Aguas Calientes', description: 'Travel from Cusco through the Sacred Valley to the town of Aguas Calientes, the gateway to Machu Picchu. Acclimatize to the altitude.' },
        { day: 2, title: 'The Lost City of the Incas', description: 'Take an early morning bus up to Machu Picchu to witness the sunrise. Enjoy a guided tour of the citadel and explore its many wonders.' },
        { day: 3, title: 'Optional Hike and Departure', description: 'For the adventurous, climb Huayna Picchu for stunning panoramic views. In the afternoon, begin your journey back to Cusco.' },
    ],
    price: 2200, continent: 'South America', travelType: 'Adventure'
  },
  {
    id: 5, name: 'Bora Bora', country: 'French Polynesia', image: 'https://picsum.photos/seed/borabora/800/600',
    images: ['https://picsum.photos/seed/borabora1/1200/800', 'https://picsum.photos/seed/borabora2/1200/800', 'https://picsum.photos/seed/borabora3/1200/800', 'https://picsum.photos/seed/borabora4/1200/800'],
    description: 'Overwater bungalows in a turquoise lagoon.',
    overview: 'Bora Bora is a small South Pacific island northwest of Tahiti in French Polynesia. Surrounded by sand-fringed motus (islets) and a turquoise lagoon protected by a coral reef, it’s known for its scuba diving. It’s also a popular luxury resort destination where some guest bungalows are perched over the water on stilts.',
    highlights: ['Overwater Bungalows', 'Mount Otemanu', 'Snorkeling with Sharks and Rays', 'Matira Beach', 'Lagoon Tour'],
    itinerary: [
        { day: 1, title: 'Arrival in Paradise', description: 'Fly into Bora Bora and take a boat transfer to your luxurious overwater bungalow. Spend the day relaxing and swimming in the lagoon.' },
        { day: 2, title: 'Lagoon Exploration', description: 'Embark on a full-day lagoon tour. Snorkel with blacktip reef sharks and stingrays, and enjoy a traditional Polynesian lunch on a private motu.' },
        { day: 3, title: 'Relax and Rejuvenate', description: 'Enjoy a day at your leisure. Relax on Matira Beach, one of the most beautiful beaches in the world, or indulge in a spa treatment at your resort.' },
    ],
    price: 3500, continent: 'Oceania', travelType: 'Luxury'
  },
  {
    id: 6, name: 'Serengeti', country: 'Tanzania', image: 'https://picsum.photos/seed/serengeti/800/600',
    images: ['https://picsum.photos/seed/serengeti1/1200/800', 'https://picsum.photos/seed/serengeti2/1200/800', 'https://picsum.photos/seed/serengeti3/1200/800', 'https://picsum.photos/seed/serengeti4/1200/800'],
    description: 'Witness the great wildebeest migration.',
    overview: 'The Serengeti ecosystem is a geographical region in Africa, spanning northern Tanzania. It is best known for its massive annual migration of over 1.5 million blue wildebeest and 250,000 zebra and for its numerous Nile crocodile and honey badger.',
    highlights: ['The Great Migration', 'Big Five Safari (Lion, Leopard, Rhino, Elephant, Buffalo)', 'Hot Air Balloon Safari', 'Ngorongoro Crater', 'Olduvai Gorge'],
    itinerary: [
        { day: 1, title: 'Arrival in the Serengeti', description: 'Arrive at the airstrip in the heart of the Serengeti and transfer to your luxury safari lodge. Embark on an evening game drive.' },
        { day: 2, title: 'The Great Migration', description: 'Spend the full day tracking the Great Migration. Witness thousands of wildebeest and zebra traverse the plains, facing predators along the way.' },
        { day: 3, title: 'Sunrise Balloon Safari', description: 'Experience a once-in-a-lifetime hot air balloon safari at sunrise, followed by a champagne breakfast in the bush. Enjoy a final game drive before departure.' },
    ],
    price: 3000, continent: 'Africa', travelType: 'Adventure'
  },
];

export const blogPosts: BlogPost[] = [
    { 
        id: 1, 
        title: 'Top 10 Hidden Gems in Europe', 
        author: 'Jane Doe', 
        date: 'October 26, 2023', 
        image: 'https://picsum.photos/seed/blog1/800/600', 
        excerpt: 'Discover stunning locations off the beaten path in Europe this summer.', 
        category: 'Travel Tips',
        content: 'Europe is full of iconic landmarks, but the real magic often lies in the places you won\'t find on a postcard. In this guide, we unveil ten hidden gems that offer breathtaking beauty without the crowds. From the fairytale village of Hallstatt in Austria, nestled by a serene lake, to the rugged, windswept shores of the Faroe Islands, these destinations promise an unforgettable adventure. We\'ll also take you to the vibrant, colorful streets of Burano in Italy and the ancient, cave-dwelling city of Matera. Prepare to be enchanted by the road less traveled.' 
    },
    { 
        id: 2, 
        title: 'A Culinary Journey Through Southeast Asia', 
        author: 'John Smith', 
        date: 'October 22, 2023', 
        image: 'https://picsum.photos/seed/blog2/800/600', 
        excerpt: 'From street food to fine dining, explore the flavors of Asia.', 
        category: 'Food & Travel',
        content: 'Southeast Asia is a paradise for food lovers. This culinary journey will take you from the bustling street food stalls of Bangkok, where the aroma of pad thai and mango sticky rice fills the air, to the sophisticated flavors of Vietnamese pho in Hanoi. We will explore the rich, complex spices of Malaysian rendang and savor the freshest seafood on the beaches of the Philippines. Each dish tells a story of culture, history, and local ingredients. Join us as we eat our way through one of the most delicious regions on Earth, one bite at a time.' 
    },
    { 
        id: 3, 
        title: 'Packing Essentials for an Adventure Trip', 
        author: 'Emily White', 
        date: 'October 15, 2023', 
        image: 'https://picsum.photos/seed/blog3/800/600', 
        excerpt: 'Never forget these crucial items for your next adventure.', 
        category: 'Guides',
        content: 'Packing for an adventure trip requires a balance of preparedness and minimalism. This guide breaks down the absolute essentials you\'ll need for any rugged journey. We cover the importance of a durable, comfortable backpack, versatile layered clothing that can handle changing weather, and sturdy waterproof hiking boots. We also discuss crucial gear like a reliable water filter, a compact first-aid kit, a powerful headlamp, and a portable power bank to keep your devices charged. With this checklist, you\'ll be ready to tackle any trail, mountain, or remote landscape with confidence.' 
    },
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