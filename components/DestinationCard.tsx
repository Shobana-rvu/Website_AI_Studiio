
import React from 'react';
import { Link } from 'react-router-dom';
import { Destination } from '../types';

interface DestinationCardProps {
    destination: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
            <div className="relative overflow-hidden">
                <img src={destination.image} alt={destination.name} className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-300" />
                 <div className="absolute top-4 left-4 bg-secondary text-primary px-3 py-1 rounded-full text-sm font-bold">{destination.travelType}</div>
            </div>
            <div className="p-6">
                <h3 className="text-2xl font-bold font-heading text-primary">{destination.name}, {destination.country}</h3>
                <p className="text-gray-600 mt-2 h-12">{destination.description}</p>
                <div className="mt-4 flex justify-between items-center">
                    <p className="text-gray-500">From <span className="text-xl font-bold text-primary">${destination.price.toLocaleString()}</span></p>
                    <Link to="#" className="text-secondary font-semibold hover:underline">View Details</Link>
                </div>
            </div>
        </div>
    );
};
