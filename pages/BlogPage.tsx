
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';

interface BlogPageProps {
    blogPosts: BlogPost[];
}

const BlogPage: React.FC<BlogPageProps> = ({ blogPosts }) => {
    const [activeCategory, setActiveCategory] = useState('All');
    const categories = ['All', ...new Set(blogPosts.map(p => p.category))];

    const filteredPosts = activeCategory === 'All' 
        ? blogPosts 
        : blogPosts.filter(post => post.category === activeCategory);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-primary text-white">
                 <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: "url('https://picsum.photos/seed/blog-hero/1920/1080')"}}></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-heading">Travel Journal</h1>
                    <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">Inspiration, tips, and stories from our adventures around the world.</p>
                </div>
            </section>

            {/* Blog Grid and Filters */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Category Filters */}
                    <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
                        {categories.map(category => (
                            <button 
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-2 md:px-6 md:py-2 rounded-full font-semibold transition-colors duration-300 ${
                                    activeCategory === category 
                                        ? 'bg-primary text-white' 
                                        : 'bg-gray-200 text-gray-700 hover:bg-primary hover:text-white'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Blog Posts Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.map(post => (
                            <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden group">
                                <div className="overflow-hidden">
                                  <Link to={`/blog/${post.id}`}>
                                    <img src={post.image} alt={post.title} className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-300"/>
                                  </Link>
                                </div>
                                <div className="p-6">
                                    <p className="text-secondary font-semibold text-sm">{post.category}</p>
                                    <h3 className="text-2xl font-bold font-heading text-primary mt-2 mb-3 h-16">{post.title}</h3>
                                    <p className="text-gray-600 h-20 overflow-hidden">{post.excerpt}</p>
                                    <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center text-sm text-gray-500">
                                        <span>By {post.author}</span>
                                        <span>{post.date}</span>
                                    </div>
                                    <Link 
                                        to={`/blog/${post.id}`}
                                        className="inline-block mt-4 text-primary font-bold hover:text-secondary transition-colors"
                                    >
                                        Read More &rarr;
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlogPage;