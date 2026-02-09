
import React from 'react';
import { blogPosts } from '../../data';

const ManageBlogPage: React.FC = () => {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Manage Blog Posts</h1>
                <button className="bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-opacity-90">
                    Create New Post
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
                 <p className="text-gray-600 mb-4">Manage your travel journal content. This is a UI demonstration; data changes are not saved.</p>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Title</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Author</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Date</th>
                                <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {blogPosts.map(post => (
                                <tr key={post.id} className="border-b">
                                    <td className="py-3 px-4">{post.title}</td>
                                    <td className="py-3 px-4">{post.author}</td>
                                    <td className="py-3 px-4">{post.date}</td>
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

export default ManageBlogPage;
