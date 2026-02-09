
import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Destination } from '../types';

interface DestinationDetailPageProps {
    destinations: Destination[];
    onBookNow: (destination: Destination) => void;
}

const DestinationDetailPage: React.FC<DestinationDetailPageProps> = ({ destinations, onBookNow }) => {
    const { id } = useParams<{ id: string }>();
    const destination = destinations.find(d => d.id === parseInt(id || ''));
    
    const [mainImage, setMainImage] = useState(destination?.images[0] || destination?.image);

    if (!destination) {
        return <Navigate to="/destinations" />;
    }

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative h-[50vh] bg-primary text-white flex items-center justify-center">
                <img src={destination.image} alt={destination.name} className="absolute inset-0 w-full h-full object-cover opacity-40" />
                <div className="text-center relative z-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold font-heading">{destination.name}</h1>
                    <p className="text-xl md:text-2xl mt-2">{destination.country}</p>
                </div>
            </section>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Image Gallery */}
                        <div>
                            <img src={mainImage} alt="Main view" className="w-full h-auto rounded-lg shadow-lg mb-4 object-cover aspect-video" />
                            <div className="grid grid-cols-4 gap-2">
                                {destination.images.map((img, index) => (
                                    <img 
                                        key={index}
                                        src={img} 
                                        alt={`Thumbnail ${index + 1}`} 
                                        className={`w-full h-24 object-cover rounded-md cursor-pointer transition-all duration-200 ${mainImage === img ? 'ring-4 ring-secondary' : 'opacity-70 hover:opacity-100'}`}
                                        onClick={() => setMainImage(img)}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Overview */}
                        <div>
                            <h2 className="text-3xl font-bold font-heading text-primary mb-4">Overview</h2>
                            <p className="text-gray-700 text-lg leading-relaxed">{destination.overview}</p>
                        </div>

                        {/* Itinerary */}
                        <div>
                             <h2 className="text-3xl font-bold font-heading text-primary mb-4">Sample Itinerary</h2>
                             <div className="space-y-6 border-l-2 border-primary pl-6">
                                {destination.itinerary.map(item => (
                                    <div key={item.day} className="relative">
                                        <div className="absolute -left-[34px] top-1 w-4 h-4 bg-secondary rounded-full border-2 border-white"></div>
                                        <h3 className="text-xl font-bold text-primary">Day {item.day}: {item.title}</h3>
                                        <p className="text-gray-600 mt-1">{item.description}</p>
                                    </div>
                                ))}
                             </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-24 bg-gray-50 p-6 rounded-lg shadow-lg">
                            <p className="text-lg text-gray-600">Starting from</p>
                            <p className="text-5xl font-bold text-primary mb-4">${destination.price.toLocaleString()}</p>
                            
                            <button onClick={() => onBookNow(destination)} className="w-full bg-secondary text-primary font-bold py-3 text-lg rounded-md hover:bg-opacity-90 transition-transform transform hover:scale-105">
                                Book This Trip
                            </button>
                            
                            <div className="mt-8">
                                <h3 className="text-xl font-bold font-heading text-primary mb-3">Trip Highlights</h3>
                                <ul className="space-y-2">
                                    {destination.highlights.map((highlight, i) => (
                                        <li key={i} className="flex items-center text-gray-700">
                                            <svg className="w-5 h-5 text-secondary mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default DestinationDetailPage;
