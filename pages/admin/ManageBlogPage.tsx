
import React, { useState, FormEvent } from 'react';
import { blogPosts as initialBlogPosts } from '../../data';
import { BlogPost } from '../../types';


interface ManageBlogPageProps {
    blogPosts: BlogPost[];
    setBlogPosts: React.Dispatch<React.SetStateAction<BlogPost[]>>;
}


const ManageBlogPage: React.FC<ManageBlogPageProps> = ({ blogPosts, setBlogPosts }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPost, setCurrentPost] = useState<Partial<BlogPost> | null>(null);

    const openModal = (post: BlogPost | null = null) => {
        setCurrentPost(post ? { ...post } : { title: '', author: '', category: '', excerpt: '' });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentPost(null);
    };

    const handleSave = (e: FormEvent) => {
        e.preventDefault();
        if (!currentPost) return;

        if (currentPost.id) {
            setBlogPosts(blogPosts.map(p => p.id === currentPost!.id ? currentPost as BlogPost : p));
        } else {
            const newPost: BlogPost = {
                ...(currentPost as Omit<BlogPost, 'id'>),
                id: Date.now(),
                date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
                image: 'https://picsum.photos/seed/newblog/800/600',
            };
            setBlogPosts([...blogPosts, newPost]);
        }
        closeModal();
    };

    const handleDelete = (id: number) => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            setBlogPosts(blogPosts.filter(p => p.id !== id));
        }
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setCurrentPost(prev => prev ? { ...prev, [name]: value } : null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Manage Blog Posts</h1>
                <button onClick={() => openModal()} className="bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-opacity-90">
                    Create New Post
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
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
                                    <td className="py-3 px-4 w-1/2">{post.title}</td>
                                    <td className="py-3 px-4">{post.author}</td>
                                    <td className="py-3 px-4">{post.date}</td>
                                    <td className="py-3 px-4">
                                        <button onClick={() => openModal(post)} className="text-blue-500 hover:underline mr-4">Edit</button>
                                        <button onClick={() => handleDelete(post.id)} className="text-red-500 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && currentPost && (
                 <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg max-h-screen overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-6">{currentPost.id ? 'Edit' : 'Create'} Blog Post</h2>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium">Title</label>
                                <input type="text" name="title" value={currentPost.title || ''} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                            </div>
                             <div>
                                <label className="block text-sm font-medium">Author</label>
                                <input type="text" name="author" value={currentPost.author || ''} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Category</label>
                                <input type="text" name="category" value={currentPost.category || ''} onChange={handleInputChange} className="w-full p-2 border rounded" required />
                            </div>
                             <div>
                                <label className="block text-sm font-medium">Excerpt</label>
                                <textarea name="excerpt" value={currentPost.excerpt || ''} onChange={handleInputChange} className="w-full p-2 border rounded" required />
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

export default ManageBlogPage;
