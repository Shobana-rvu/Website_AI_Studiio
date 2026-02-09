
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { BlogPost } from '../types';

interface BlogDetailPageProps {
    blogPosts: BlogPost[];
}

const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ blogPosts }) => {
    const { id } = useParams<{ id: string }>();
    const post = blogPosts.find(p => p.id === parseInt(id || ''));

    if (!post) {
        return <Navigate to="/blog" />;
    }

    return (
        <div className="bg-white">
            {/* Post Header */}
            <section className="relative h-[40vh] md:h-[50vh] text-white">
                <img src={post.image} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="text-center p-4">
                        <p className="bg-secondary text-primary font-bold py-1 px-3 rounded-full inline-block mb-4">{post.category}</p>
                        <h1 className="text-4xl md:text-6xl font-extrabold font-heading">{post.title}</h1>
                        <p className="mt-4 text-lg">By {post.author} on {post.date}</p>
                    </div>
                </div>
            </section>

            {/* Post Content */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="prose lg:prose-xl text-gray-700 leading-relaxed space-y-6">
                            <p>{post.content}</p>
                        </div>
                        <div className="mt-12 text-center">
                            <Link to="/blog" className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105 inline-block">
                                &larr; Back to Blog
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlogDetailPage;
