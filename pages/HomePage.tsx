
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { testimonials } from '../data';
import { DestinationCard } from '../components/DestinationCard';
import { UsersIcon, AwardIcon, CompassIcon } from '../components/IconComponents';
import { Destination } from '../types';

interface HomePageProps {
    destinations: Destination[];
    onBookNow: (destination: Destination) => void;
}

const HomePage: React.FC<HomePageProps> = ({ destinations, onBookNow }) => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="space-y-16 md:space-y-24">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center text-white -mt-20">
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <img src="https://picsum.photos/seed/travel-hero/1920/1080" alt="Exotic destination" className="absolute inset-0 w-full h-full object-cover" />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl md:text-7xl font-extrabold font-heading drop-shadow-lg mb-4">Explore the World with Excellence</h1>
                    <p className="text-lg md:text-2xl max-w-3xl mx-auto drop-shadow-md">Your journey to unforgettable destinations begins here. Let us craft your perfect getaway.</p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <input type="text" placeholder="Search for a destination..." className="w-full max-w-sm px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-4 focus:ring-secondary focus:ring-opacity-50" />
                        <button className="bg-secondary text-primary font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105">Search</button>
                    </div>
                </div>
            </section>

            {/* Featured Destinations */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold font-heading text-center text-primary mb-2">Featured Destinations</h2>
                <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Handpicked by our travel experts, these destinations offer a unique and unforgettable experience.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinations.slice(0, 3).map(dest => (
                        <DestinationCard key={dest.id} destination={dest} onBookNow={onBookNow} />
                    ))}
                </div>
                 <div className="text-center mt-12">
                    <Link to="/destinations" className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105 inline-block">
                        View All Destinations
                    </Link>
                </div>
            </section>
            
            {/* Why Choose Us */}
            <section className="bg-gray-100 py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold font-heading text-center text-primary mb-12">Why Choose WorldClass?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="flex flex-col items-center p-6">
                            <div className="bg-secondary text-primary p-4 rounded-full mb-4">
                               <AwardIcon className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold font-heading text-primary mb-2">Expert Curation</h3>
                            <p className="text-gray-600">Our team of seasoned travel experts meticulously vets and selects every destination and activity to ensure the highest quality.</p>
                        </div>
                        <div className="flex flex-col items-center p-6">
                             <div className="bg-secondary text-primary p-4 rounded-full mb-4">
                               <CompassIcon className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold font-heading text-primary mb-2">Personalized Service</h3>
                            <p className="text-gray-600">We believe travel is personal. We tailor every itinerary to your unique tastes, interests, and desires for a truly bespoke journey.</p>
                        </div>
                        <div className="flex flex-col items-center p-6">
                            <div className="bg-secondary text-primary p-4 rounded-full mb-4">
                               <UsersIcon className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold font-heading text-primary mb-2">Peace of Mind</h3>
                            <p className="text-gray-600">From 24/7 support to comprehensive travel insurance, we handle all the details so you can travel with confidence and ease.</p>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Testimonials */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold font-heading text-center text-primary mb-12">What Our Travelers Say</h2>
                <div className="relative max-w-3xl mx-auto h-64 overflow-hidden">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={testimonial.id}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentTestimonial ? 'opacity-100' : 'opacity-0'}`}
                        >
                            <div className="flex flex-col items-center text-center">
                                <img src={testimonial.avatar} alt={testimonial.name} className="w-20 h-20 rounded-full mb-4" />
                                <p className="text-xl italic text-gray-700 mb-4">"{testimonial.quote}"</p>
                                <p className="font-bold text-primary">{testimonial.name}</p>
                                <p className="text-gray-500">{testimonial.location}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
             <section className="bg-cover bg-center bg-fixed py-24" style={{backgroundImage: "url('https://picsum.photos/seed/cta-bg/1920/1080')"}}>
                 <div className="absolute inset-0 bg-primary opacity-80"></div>
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                     <h2 className="text-4xl font-bold font-heading text-white mb-4">Ready for Your Next Adventure?</h2>
                     <p className="text-xl text-gray-200 mb-8">Let us help you plan the trip of a lifetime. Contact our travel experts today!</p>
                     <Link to="/contact" className="bg-secondary text-primary font-bold py-4 px-10 rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105 inline-block text-lg">
                         Get in Touch
                     </Link>
                 </div>
             </section>
        </div>
    );
};

export default HomePage;
