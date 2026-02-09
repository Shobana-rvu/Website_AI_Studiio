
import React, { useState, FormEvent } from 'react';
import { Destination } from '../../types';

interface ManageDestinationsPageProps {
    destinations: Destination[];
    setDestinations: React.Dispatch<React.SetStateAction<Destination[]>>;
}

const ManageDestinationsPage: React.FC<ManageDestinationsPageProps> = ({ destinations, setDestinations }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentDestination, setCurrentDestination] = useState<Partial<Destination> | null>(null);

    const openModal = (dest: Destination | null = null) => {
        setCurrentDestination(dest ? { ...dest } : { name: '', country: '', description: '', price: 0 });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentDestination(null);
    };

    const handleSave = (e: FormEvent) => {
        e.preventDefault();
        if (!currentDestination) return;

        if (currentDestination.id) {
            // Editing existing destination
            setDestinations(destinations.map(d => d.id === currentDestination!.id ? currentDestination as Destination : d));
        } else {
            // Adding new destination
            const newDestination: Destination = {
                ...(currentDestination as Omit<Destination, 'id'>),
                id: Date.now(),
                image: 'https://picsum.photos/seed/new/800/600', // Placeholder
                images: [],
                overview: '',
                highlights: [],
                itinerary: [],
                continent: 'Europe', // Default
                travelType: 'Cultural' // Default
            };
            setDestinations([...destinations, newDestination]);
        }
        closeModal();
    };
    
    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this destination?')) {
            setDestinations(destinations.filter(d => d.id !== id));
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setCurrentDestination(prev => prev ? { ...prev, [name]: value } : null);
    };


    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Manage Destinations</h1>
                <button onClick={() => openModal()} className="bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-opacity-90">
                    Add New Destination
                </button>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Name</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Country</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Price</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {destinations.map(dest => (
                                <tr key={dest.id} className="border-b">
                                    <td className="py-3 px-4">{dest.name}</td>
                                    <td className="py-3 px-4">{dest.country}</td>
                                    <td className="py-3 px-4">${dest.price.toLocaleString()}</td>
                                    <td className="py-3 px-4">
                                        <button onClick={() => openModal(dest)} className="text-blue-500 hover:underline mr-4">Edit</button>
                                        <button onClick={() => handleDelete(dest.id)} className="text-red-500 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && currentDestination && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg max-h-screen overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-6">{currentDestination.id ? 'Edit' : 'Add'} Destination</h2>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium">Name</label>
                                <input type="text" name="name" value={currentDestination.name || ''} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                            </div>
                             <div>
                                <label className="block text-sm font-medium">Country</label>
                                <input type="text" name="country" value={currentDestination.country || ''} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                            </div>
                             <div>
                                <label className="block text-sm font-medium">Description</label>
                                <textarea name="description" value={currentDestination.description || ''} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                            </div>
                             <div>
                                <label className="block text-sm font-medium">Price</label>
                                <input type="number" name="price" value={currentDestination.price || 0} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                            </div>
                            <div className="flex justify-end space-x-4 mt-6">
                                <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary text-white rounded">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageDestinationsPage;
