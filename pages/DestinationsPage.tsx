
import React, { useState, useMemo } from 'react';
import { Destination } from '../types';
import { DestinationCard } from '../components/DestinationCard';

interface DestinationsPageProps {
    destinations: Destination[];
    onBookNow: (destination: Destination) => void;
}

const DestinationsPage: React.FC<DestinationsPageProps> = ({ destinations, onBookNow }) => {
    const [filters, setFilters] = useState({
        continent: 'All',
        price: 'All',
        type: 'All',
    });
    const [sortOrder, setSortOrder] = useState('default');

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };
    
    const sortedAndFilteredDestinations = useMemo(() => {
        let result = destinations.filter(dest => {
            const continentMatch = filters.continent === 'All' || dest.continent === filters.continent;
            const typeMatch = filters.type === 'All' || dest.travelType === filters.type;
            const priceMatch = filters.price === 'All' ||
                (filters.price === 'under1500' && dest.price < 1500) ||
                (filters.price === '1500-2500' && dest.price >= 1500 && dest.price <= 2500) ||
                (filters.price === 'over2500' && dest.price > 2500);

            return continentMatch && typeMatch && priceMatch;
        });

        if (sortOrder === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOrder === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        }

        return result;

    }, [filters, destinations, sortOrder]);


    return (
        <div>
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-primary text-white">
                 <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: "url('https://picsum.photos/seed/dest-hero/1920/1080')"}}></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-heading">Our Destinations</h1>
                    <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">From iconic cities to remote paradises, your next adventure awaits.</p>
                </div>
            </section>
            
            {/* Filters and Grid */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Filter Bar */}
                    <div className="bg-white p-6 rounded-lg shadow-lg mb-12 flex flex-col md:flex-row gap-4 items-center">
                        <h3 className="text-lg font-bold text-primary whitespace-nowrap">Filter & Sort:</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                             <select name="continent" value={filters.continent} onChange={handleFilterChange} className="w-full p-2 border border-gray-300 rounded-md">
                                <option value="All">All Continents</option>
                                <option value="Europe">Europe</option>
                                <option value="Asia">Asia</option>
                                <option value="North America">North America</option>
                                <option value="South America">South America</option>
                                <option value="Africa">Africa</option>
                                <option value="Oceania">Oceania</option>
                            </select>
                             <select name="price" value={filters.price} onChange={handleFilterChange} className="w-full p-2 border border-gray-300 rounded-md">
                                <option value="All">All Price Ranges</option>
                                <option value="under1500">Under $1500</option>
                                <option value="1500-2500">$1500 - $2500</option>
                                <option value="over2500">Over $2500</option>
                            </select>
                             <select name="type" value={filters.type} onChange={handleFilterChange} className="w-full p-2 border border-gray-300 rounded-md">
                                <option value="All">All Travel Types</option>
                                <option value="Adventure">Adventure</option>
                                <option value="Relaxation">Relaxation</option>
                                <option value="Cultural">Cultural</option>
                                <option value="Luxury">Luxury</option>
                            </select>
                             <select name="sort" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="w-full p-2 border border-gray-300 rounded-md">
                                <option value="default">Sort by Default</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                    
                    {/* Destinations Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {sortedAndFilteredDestinations.map(dest => (
                           <DestinationCard key={dest.id} destination={dest} onBookNow={onBookNow} />
                        ))}
                    </div>
                     {sortedAndFilteredDestinations.length === 0 && (
                        <div className="text-center col-span-full py-16">
                            <h3 className="text-2xl font-bold text-primary">No Destinations Found</h3>
                            <p className="text-gray-600 mt-2">Try adjusting your filters to find your perfect trip.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default DestinationsPage;
