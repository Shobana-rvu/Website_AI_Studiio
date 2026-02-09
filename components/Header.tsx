
import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { PlaneIcon } from './IconComponents';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Services', path: '/services' },
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-2">
            <PlaneIcon className={`w-8 h-8 transition-colors duration-300 ${isScrolled ? 'text-primary' : 'text-white'}`} />
            <span className={`text-2xl font-heading font-bold transition-colors duration-300 ${isScrolled ? 'text-primary' : 'text-white'}`}>WorldClass</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => 
                  `font-semibold tracking-wide transition-colors duration-300 ${
                    isScrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-secondary'
                  } ${isActive && (isScrolled ? 'text-primary' : 'text-secondary')}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/contact" className="hidden lg:inline-block bg-secondary text-primary font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105">
              Book Now
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white focus:outline-none"
            >
              <svg className={`w-6 h-6 ${isScrolled ? 'text-primary' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({isActive}) => `block px-3 py-2 rounded-md text-base font-semibold ${isActive ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                {link.name}
              </NavLink>
            ))}
             <div className="p-2">
                <Link to="/contact" onClick={() => setIsOpen(false)} className="w-full text-center block bg-secondary text-primary font-bold py-2 px-6 rounded-full hover:bg-opacity-90 transition-transform transform hover:scale-105">
                    Book Now
                </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
