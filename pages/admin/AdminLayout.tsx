
import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';

interface AdminLayoutProps {
    setAuth: (isAuth: boolean) => void;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ setAuth }) => {
    const navigate = useNavigate();
    const [isSidebarOpen, setSidebarOpen] = useState(true);

    const handleLogout = () => {
        setAuth(false);
        navigate('/admin/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
        { name: 'Destinations', path: '/admin/destinations', icon: '🌍' },
        { name: 'Blog Posts', path: '/admin/blog', icon: '✍️' },
        { name: 'Settings', path: '/admin/settings', icon: '⚙️' },
    ];
    
    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className={`bg-primary text-white ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 flex flex-col`}>
                <div className="flex items-center justify-between p-4 h-16 border-b border-blue-800">
                    {isSidebarOpen && <span className="text-xl font-bold font-heading">WorldClass</span>}
                    <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 rounded-md hover:bg-blue-800">
                        {isSidebarOpen ? '‹' : '›'}
                    </button>
                </div>
                <nav className="flex-1 mt-4">
                    {navItems.map(item => (
                        <NavLink 
                            key={item.name} 
                            to={item.path} 
                            className={({isActive}) => `flex items-center p-4 my-1 mx-2 rounded-md transition-colors ${isActive ? 'bg-secondary text-primary' : 'hover:bg-blue-800'}`}
                        >
                            <span className="text-2xl">{item.icon}</span>
                            {isSidebarOpen && <span className="ml-4 font-semibold">{item.name}</span>}
                        </NavLink>
                    ))}
                </nav>
                <div className="p-4 border-t border-blue-800">
                    <button onClick={handleLogout} className="flex items-center p-2 w-full rounded-md text-left hover:bg-blue-800">
                        <span className="text-2xl">🚪</span>
                        {isSidebarOpen && <span className="ml-4 font-semibold">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white shadow-sm p-4 h-16 flex items-center justify-between">
                     <h1 className="text-xl font-semibold text-gray-800">Admin Panel</h1>
                     <div className="text-sm">Welcome, Admin!</div>
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
