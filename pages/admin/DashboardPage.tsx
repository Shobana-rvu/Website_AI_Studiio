
import React from 'react';

const DashboardPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-500 text-sm font-medium">Total Visitors</h3>
                    <p className="text-3xl font-bold text-primary">12,345</p>
                    <p className="text-green-500 text-sm">+5.4% this month</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
                    <p className="text-3xl font-bold text-primary">456</p>
                    <p className="text-green-500 text-sm">+12% this month</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-500 text-sm font-medium">Blog Posts</h3>
                    <p className="text-3xl font-bold text-primary">28</p>
                    <p className="text-gray-500 text-sm">3 new posts this month</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-500 text-sm font-medium">Revenue</h3>
                    <p className="text-3xl font-bold text-primary">$1.2M</p>
                    <p className="text-green-500 text-sm">+8.2% this month</p>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="mt-8 bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
                <ul className="divide-y divide-gray-200">
                    <li className="py-3 flex justify-between items-center">
                        <div>
                            <p className="font-semibold text-gray-700">New booking for Paris</p>
                            <p className="text-sm text-gray-500">John Doe - 2 hours ago</p>
                        </div>
                        <span className="text-sm font-semibold text-green-600">$1,200</span>
                    </li>
                     <li className="py-3 flex justify-between items-center">
                        <div>
                            <p className="font-semibold text-gray-700">New blog post published</p>
                            <p className="text-sm text-gray-500">"Top 10 Hidden Gems in Europe" - 1 day ago</p>
                        </div>
                    </li>
                     <li className="py-3 flex justify-between items-center">
                        <div>
                            <p className="font-semibold text-gray-700">Contact form submission</p>
                            <p className="text-sm text-gray-500">From Sarah L. - 2 days ago</p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default DashboardPage;
