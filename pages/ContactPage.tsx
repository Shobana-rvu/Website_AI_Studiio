
import React, { useState, FormEvent } from 'react';
import { MapPinIcon } from '../components/IconComponents';

const ContactPage: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // In a real application, form data would be sent to a server here.
        // For demonstration, we'll reset the form after a delay.
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', phone: '', message: '' });
        }, 5000);
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-primary text-white">
                <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: "url('https://picsum.photos/seed/contact-hero/1920/1080')"}}></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-heading">Get In Touch</h1>
                    <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">We're here to help you plan your next unforgettable journey. Reach out to us anytime.</p>
                </div>
            </section>
            
            {/* Contact Form and Info */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white p-8 rounded-lg shadow-lg min-h-[550px]">
                            {isSubmitted ? (
                                <div className="text-center flex flex-col justify-center items-center h-full">
                                    <h2 className="text-3xl font-bold font-heading text-primary mb-4">Thank You!</h2>
                                    <p className="text-lg text-gray-700">Your message has been successfully submitted.</p>
                                    <p className="text-gray-600 mt-2">Our team will get back to you shortly.</p>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-3xl font-bold font-heading text-primary mb-6">Send Us a Message</h2>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                            <input type="text" id="name" value={formData.name} onChange={handleInputChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" required />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                            <input type="email" id="email" value={formData.email} onChange={handleInputChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" required />
                                        </div>
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number (Optional)</label>
                                            <input type="tel" id="phone" value={formData.phone} onChange={handleInputChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                                        </div>
                                        <div>
                                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                                            <textarea id="message" rows={4} value={formData.message} onChange={handleInputChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" required></textarea>
                                        </div>
                                        <div>
                                            <button type="submit" className="w-full bg-secondary text-primary font-bold py-3 px-6 rounded-md hover:bg-opacity-90 transition-transform transform hover:scale-105">
                                                Submit Inquiry
                                            </button>
                                        </div>
                                    </form>
                                </>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold font-heading text-primary">Contact Information</h2>
                            <p className="text-gray-600">Have a question or need to speak with a travel expert? We're available 24/7 to assist you.</p>
                            <div className="space-y-4 text-lg">
                                <p className="flex items-start"><strong className="w-24">Address:</strong> 123 Luxury Lane, Travel City, 90210</p>
                                <p className="flex items-center"><strong className="w-24">Phone:</strong> +1 (800) 123-4567</p>
                                <p className="flex items-center"><strong className="w-24">Email:</strong> contact@worldclass.com</p>
                            </div>
                            {/* Map Placeholder */}
                            <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
                               <MapPinIcon className="w-12 h-12" /> <span className="ml-2">Google Maps Placeholder</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
