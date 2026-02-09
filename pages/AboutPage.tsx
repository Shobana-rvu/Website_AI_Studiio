
import React from 'react';
import { teamMembers } from '../data';
import { PlaneIcon, UsersIcon, AwardIcon } from '../components/IconComponents';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-primary text-white">
                <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: "url('https://picsum.photos/seed/about-hero/1920/1080')"}}></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
                    <h1 className="text-5xl md:text-6xl font-extrabold font-heading">About WorldClass</h1>
                    <p className="text-lg md:text-xl mt-4 max-w-3xl mx-auto">Discover the story behind our passion for creating extraordinary travel experiences.</p>
                </div>
            </section>

            {/* Introduction Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold font-heading text-primary mb-4">Our Journey to Excellence</h2>
                            <p className="text-gray-600 mb-4 text-lg">
                                Founded on a love for exploration and a commitment to impeccable service, WorldClass was born from a desire to redefine luxury travel. We believe that a journey should be more than just a trip; it should be a seamless collection of unforgettable moments.
                            </p>
                            <p className="text-gray-600">
                                From the sun-kissed beaches of the Maldives to the rugged landscapes of Patagonia, our expertise spans the globe. We leverage our extensive network and firsthand knowledge to design journeys that are as unique as our clients.
                            </p>
                        </div>
                        <div>
                            <img src="https://picsum.photos/seed/journey/800/600" alt="Travel agency team" className="rounded-lg shadow-xl" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="bg-gray-50 py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
                    <div className="p-8 bg-white rounded-lg shadow-lg">
                        <h3 className="text-3xl font-bold font-heading text-primary mb-3">Our Mission</h3>
                        <p className="text-gray-600">To inspire and enable transformative travel experiences through personalized service, expert knowledge, and an unwavering commitment to quality, ensuring every journey is exceptional.</p>
                    </div>
                    <div className="p-8 bg-white rounded-lg shadow-lg">
                        <h3 className="text-3xl font-bold font-heading text-primary mb-3">Our Vision</h3>
                        <p className="text-gray-600">To be the world's most trusted and innovative travel agency, renowned for crafting unique and sustainable journeys that connect people with cultures and create lifelong memories.</p>
                    </div>
                </div>
            </section>

             {/* Statistics Section */}
            <section className="py-16 md:py-24 bg-primary text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-4">
                            <PlaneIcon className="w-12 h-12 mx-auto mb-4 text-secondary"/>
                            <p className="text-5xl font-bold font-heading">50+</p>
                            <p className="text-xl text-gray-300">Countries Visited</p>
                        </div>
                        <div className="p-4">
                             <UsersIcon className="w-12 h-12 mx-auto mb-4 text-secondary"/>
                            <p className="text-5xl font-bold font-heading">10,000+</p>
                            <p className="text-xl text-gray-300">Happy Travelers</p>
                        </div>
                        <div className="p-4">
                             <AwardIcon className="w-12 h-12 mx-auto mb-4 text-secondary"/>
                            <p className="text-5xl font-bold font-heading">200+</p>
                            <p className="text-xl text-gray-300">5-Star Reviews</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold font-heading text-center text-primary mb-12">Meet Our Expert Team</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map(member => (
                            <div key={member.id} className="text-center group">
                                <div className="relative overflow-hidden rounded-lg">
                                    <img src={member.image} alt={member.name} className="w-full h-auto transform group-hover:scale-110 transition-transform duration-300" />
                                </div>
                                <h4 className="text-xl font-bold text-primary mt-4">{member.name}</h4>
                                <p className="text-secondary">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
