
import React from 'react';
import { destinations } from '../../data';

const ManageDestinationsPage: React.FC = () => {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Manage Destinations</h1>
                <button className="bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-opacity-90">
                    Add New Destination
                </button>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-600 mb-4">Here you can add, edit, or delete travel destinations. The functionality is for demonstration purposes only and will not persist changes.</p>
                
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
                                        <button className="text-blue-500 hover:underline mr-4">Edit</button>
                                        <button className="text-red-500 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageDestinationsPage;
