import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import Button from './Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false); // Close menu on route change
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed w-full z-50 top-0 left-0 transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-brand-dark text-gray-300 py-2 text-xs sm:text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-6">
            <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center hover:text-brand-accent transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              {BUSINESS_INFO.phone}
            </a>
            <a href={`mailto:${BUSINESS_INFO.email}`} className="flex items-center hover:text-brand-accent transition-colors">
              <Mail className="w-4 h-4 mr-2" />
              {BUSINESS_INFO.email}
            </a>
          </div>
          <div className="flex items-center space-x-4">
             <span>Maharashtra's Trusted Solar Partner</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className={`w-full ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-5'} transition-all duration-300`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo - Replaced SVG with Image as requested */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
               {/* Ensure logo.png is in your public folder */}
              <img 
                src="/logo.png" 
                alt="Trimurti Solar Logo" 
                className="h-12 w-auto md:h-16 object-contain"
                onError={(e) => {
                  // Fallback if image is missing during development
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement?.classList.add('fallback-logo');
                }}
              />
              {/* Fallback text if image fails to load */}
              <span className="hidden fallback-logo:block text-2xl font-bold text-brand-dark">TRIMURTI</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium text-sm uppercase tracking-wide transition-colors ${
                  location.pathname === link.path 
                    ? 'text-brand-accent font-bold' 
                    : 'text-gray-700 hover:text-brand-blue'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button 
              variant="primary" 
              href={BUSINESS_INFO.whatsappLink} 
              external 
              className="!py-2 !px-4 text-sm"
            >
              Get Quote
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute w-full left-0 border-t border-gray-100">
          <div className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium text-lg py-2 border-b border-gray-100 ${
                   location.pathname === link.path ? 'text-brand-accent' : 'text-gray-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button variant="primary" href={BUSINESS_INFO.whatsappLink} external fullWidth>
              Get a Free Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;