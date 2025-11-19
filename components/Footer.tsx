import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: About */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">TRIMURTI</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Leading the way in sustainable energy solutions. We provide world-class solar installations for homes, businesses, and agriculture across the region.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-accent transition-colors text-white">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-brand-accent pl-3">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`} className="text-gray-400 hover:text-brand-accent transition-colors flex items-center">
                    <span className="mr-2">›</span> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-brand-accent pl-3">Our Services</h4>
            <ul className="space-y-3">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link to="/services" className="text-gray-400 hover:text-brand-accent transition-colors flex items-center">
                    <span className="mr-2">›</span> {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 border-l-4 border-brand-accent pl-3">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-brand-accent mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-400">{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-brand-accent mr-3 flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-gray-400 hover:text-white">{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-brand-accent mr-3 flex-shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-gray-400 hover:text-white break-all">{BUSINESS_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-white/10 my-12" />

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Trimurti Solar Energy Associates. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0">
             <a href="#" className="hover:text-white mr-4">Privacy Policy</a>
             <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
