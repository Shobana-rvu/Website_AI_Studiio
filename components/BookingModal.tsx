
import React, { useState, FormEvent, useEffect } from 'react';
import { Destination } from '../types';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    destination: Destination | null;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, destination }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [date, setDate] = useState('');
    const [travelers, setTravelers] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        // Reset form when modal opens for a new destination
        if (isOpen) {
            setName('');
            setEmail('');
            setDate('');
            setTravelers(1);
            setIsSubmitted(false);
        }
    }, [isOpen]);
    
    if (!isOpen || !destination) return null;

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Basic validation
        if (name && email && date && travelers > 0) {
            setIsSubmitted(true);
            setTimeout(() => {
                onClose();
            }, 3000); // Close modal after 3 seconds
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4" onClick={onClose}>
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg relative" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
                
                {isSubmitted ? (
                    <div className="text-center py-10">
                        <h2 className="text-3xl font-bold font-heading text-primary mb-4">Thank You!</h2>
                        <p className="text-lg text-gray-700">Your booking inquiry for <strong>{destination.name}</strong> has been received.</p>
                        <p className="text-gray-600 mt-2">We will contact you at {email} shortly with more details.</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-3xl font-bold font-heading text-primary mb-2">Book Your Trip to {destination.name}</h2>
                        <p className="text-gray-600 mb-6">Complete the form below to start your adventure.</p>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="date" className="block text-sm font-medium text-gray-700">Travel Date</label>
                                    <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required />
                                </div>
                                <div>
                                    <label htmlFor="travelers" className="block text-sm font-medium text-gray-700">Travelers</label>
                                    <input type="number" id="travelers" min="1" value={travelers} onChange={e => setTravelers(parseInt(e.target.value))} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md" required />
                                </div>
                            </div>
                            <div className="pt-4">
                                <button type="submit" className="w-full bg-secondary text-primary font-bold py-3 px-6 rounded-md hover:bg-opacity-90 transition-transform transform hover:scale-105">
                                    Submit Inquiry
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default BookingModal;
