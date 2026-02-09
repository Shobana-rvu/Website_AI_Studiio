
import React from 'react';
import { Link } from 'react-router-dom';
import { PlaneIcon } from './IconComponents';

const Footer: React.FC = () => {
    return (
        <footer className="bg-primary text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* About Section */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center space-x-2">
                            <PlaneIcon className="w-8 h-8 text-secondary" />
                            <span className="text-2xl font-heading font-bold text-white">WorldClass</span>
                        </Link>
                        <p className="text-gray-300">Explore the World with Excellence. We are dedicated to crafting unforgettable travel experiences tailored to your dreams.</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold font-heading text-secondary mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
                            <li><Link to="/destinations" className="hover:text-secondary transition-colors">Destinations</Link></li>
                            <li><Link to="/blog" className="hover:text-secondary transition-colors">Blog</Link></li>
                            <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-bold font-heading text-secondary mb-4">Services</h3>
                        <ul className="space-y-2">
                            <li><Link to="/services" className="hover:text-secondary transition-colors">Flight Booking</Link></li>
                            <li><Link to="/services" className="hover:text-secondary transition-colors">Hotel Reservation</Link></li>
                            <li><Link to="/services" className="hover:text-secondary transition-colors">Tour Packages</Link></li>
                            <li><Link to="/services" className="hover:text-secondary transition-colors">Custom Itinerary</Link></li>
                        </ul>
                    </div>
                    
                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-bold font-heading text-secondary mb-4">Subscribe to our Newsletter</h3>
                        <p className="text-gray-300 mb-4">Get the latest travel deals and inspiration straight to your inbox.</p>
                        <form className="flex">
                            <input type="email" placeholder="Your Email" className="w-full px-4 py-2 text-gray-800 rounded-l-md focus:outline-none" />
                            <button type="submit" className="bg-secondary text-primary font-bold px-4 py-2 rounded-r-md hover:bg-opacity-90 transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-blue-800 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <p className="text-gray-400">&copy; {new Date().getFullYear()} WorldClass. All Rights Reserved.</p>
                    <div className="flex items-center space-x-4 mt-4 md:mt-0">
                        <Link to="#" className="hover:text-secondary transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-secondary transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
