
import React from 'react';

const SettingsPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>
            <p className="text-gray-600 mb-6">Manage your website's appearance, SEO, and integrations. These controls are for demonstration and are not functional.</p>

            <div className="space-y-8">
                {/* Theme Customization */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Theme Customization</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Primary Color</label>
                            <div className="flex items-center mt-1">
                                <input type="color" defaultValue="#0B3D91" className="w-10 h-10" />
                                <input type="text" defaultValue="#0B3D91" className="ml-2 w-full px-3 py-2 border border-gray-300 rounded-md" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Secondary Color</label>
                            <div className="flex items-center mt-1">
                                <input type="color" defaultValue="#D4AF37" className="w-10 h-10" />
                                <input type="text" defaultValue="#D4AF37" className="ml-2 w-full px-3 py-2 border border-gray-300 rounded-md" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Heading Font</label>
                            <select className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md">
                                <option>Poppins</option>
                                <option>Montserrat</option>
                                <option>Lato</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Body Font</label>
                            <select className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md">
                                <option>Open Sans</option>
                                <option>Roboto</option>
                                <option>Nunito</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* SEO Settings */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">SEO Settings</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Meta Title</label>
                            <input type="text" defaultValue="WorldClass – International Travel Agency" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Meta Description</label>
                            <textarea rows={3} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md">Explore the World with Excellence. Premium travel agency for bespoke international journeys.</textarea>
                        </div>
                    </div>
                </div>
                
                {/* Social Media Integration */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Social Media Links</h2>
                     <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Facebook URL</label>
                            <input type="text" placeholder="https://facebook.com/your-page" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Instagram URL</label>
                            <input type="text" placeholder="https://instagram.com/your-profile" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" />
                        </div>
                     </div>
                </div>

                <div className="flex justify-end">
                    <button className="bg-primary text-white font-bold py-2 px-6 rounded-md hover:bg-opacity-90">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
