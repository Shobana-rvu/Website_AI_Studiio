
import React, { useState } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DestinationsPage from './pages/DestinationsPage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import ManageDestinationsPage from './pages/admin/ManageDestinationsPage';
import ManageBlogPage from './pages/admin/ManageBlogPage';
import SettingsPage from './pages/admin/SettingsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import BlogDetailPage from './pages/BlogDetailPage';
import BookingModal from './components/BookingModal';
import { destinations as initialDestinations, blogPosts as initialBlogPosts } from './data';
import { Destination, BlogPost } from './types';

const App: React.FC = () => {
    return (
        <HashRouter>
            <Main />
        </HashRouter>
    );
};

const Main: React.FC = () => {
    const location = useLocation();
    const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
    const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);

    const [bookingModalOpen, setBookingModalOpen] = useState(false);
    const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

    const handleOpenBookingModal = (destination: Destination) => {
        setSelectedDestination(destination);
        setBookingModalOpen(true);
    };

    const handleCloseBookingModal = () => {
        setBookingModalOpen(false);
        setSelectedDestination(null);
    };

    const isLoginPage = location.pathname === '/admin/login';
    const isAdminPage = location.pathname.startsWith('/admin') && !isLoginPage;

    return (
        <div className="bg-gray-50 font-sans text-gray-800">
            {isAdminPage ? null : !isLoginPage && <Header />}
            <main>
                <Routes>
                    <Route path="/" element={<HomePage onBookNow={handleOpenBookingModal} destinations={destinations} />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/destinations" element={<DestinationsPage onBookNow={handleOpenBookingModal} destinations={destinations} />} />
                    <Route path="/destinations/:id" element={<DestinationDetailPage onBookNow={handleOpenBookingModal} destinations={destinations} />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/blog" element={<BlogPage blogPosts={blogPosts} />} />
                    <Route path="/blog/:id" element={<BlogDetailPage blogPosts={blogPosts} />} />
                    <Route path="/contact" element={<ContactPage />} />
                    
                    <Route path="/admin/login" element={<AdminLogin setAuth={setIsAdminAuthenticated} />} />
                    
                    <Route 
                        path="/admin" 
                        element={
                            isAdminAuthenticated ? <AdminLayout setAuth={setIsAdminAuthenticated} /> : <Navigate to="/admin/login" />
                        }
                    >
                        <Route index element={<Navigate to="dashboard" />} />
                        <Route path="dashboard" element={<DashboardPage />} />
                        <Route path="destinations" element={<ManageDestinationsPage destinations={destinations} setDestinations={setDestinations} />} />
                        <Route path="blog" element={<ManageBlogPage blogPosts={blogPosts} setBlogPosts={setBlogPosts} />} />
                        <Route path="settings" element={<SettingsPage />} />
                    </Route>
                </Routes>
            </main>
            {isAdminPage ? null : !isLoginPage && <Footer />}
            <BookingModal
                isOpen={bookingModalOpen}
                onClose={handleCloseBookingModal}
                destination={selectedDestination}
            />
        </div>
    );
};

export default App;