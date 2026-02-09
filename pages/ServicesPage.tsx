
import React from 'react';
import { services } from '../data';

const ServicesPage: React.FC = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-primary text-white">
                <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: "url('https://picsum.photos/seed/services-hero/1920/1080')"}}></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-heading">Our Services</h1>
                    <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">Comprehensive travel solutions designed for your comfort and convenience.</p>
                </div>
            </section>
            
            {/* Services Grid */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                         <h2 className="text-4xl font-bold font-heading text-primary mb-2">End-to-End Travel Expertise</h2>
                         <p className="text-center text-gray-600 max-w-2xl mx-auto">From the moment you dream of a trip to the moment you return home, we handle every detail with precision and care.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map(service => (
                            <div key={service.id} className="bg-white p-8 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
                                <div className="flex justify-center mb-4">
                                    <div className="bg-primary p-4 rounded-full">
                                        {service.icon}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold font-heading text-primary mb-3">{service.title}</h3>
                                <p className="text-gray-600">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;
