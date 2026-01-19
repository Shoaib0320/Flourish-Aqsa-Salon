
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, MapPin, Phone, Instagram, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-plum text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
             <Link to="/" className="flex flex-col">
               <span className="text-3xl font-serif tracking-tighter text-white">FLOURISH</span>
               <span className="text-xs uppercase tracking-[0.2em] font-medium text-gold-soft">Salon By Aqsa Danish</span>
            </Link>
            <p className="text-gray-300 leading-relaxed font-light">
              Premium bridal and beauty salon in Karachi, dedicated to making every woman feel radiant and confident through expert artistry and luxury care.
            </p>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-gold-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-gold-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-gold-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-serif text-gold-soft">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Services', 'Bridal Gallery', 'Book Appointment', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} 
                    className="text-gray-300 hover:text-gold-soft transition-colors font-light tracking-wide text-sm uppercase"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="text-xl font-serif text-gold-soft">Contact Us</h4>
            <ul className="space-y-4 text-gray-300 font-light">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-gold-soft shrink-0" />
                <span className="text-sm">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-gold-soft" />
                <span className="text-sm">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center">
                <Instagram className="w-5 h-5 mr-3 text-gold-soft" />
                <span className="text-sm">@flourishsalon_aqsadanish</span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="space-y-6">
            <h4 className="text-xl font-serif text-gold-soft">Salon Hours</h4>
            <ul className="space-y-4 text-gray-300 font-light text-sm">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Mon - Sat:</span>
                <span>11:00 AM - 08:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Sunday:</span>
                <span>12:00 PM - 07:00 PM</span>
              </li>
            </ul>
            <p className="text-xs text-gold-soft/60 italic font-light">
              Note: Appointments are recommended for bridal services.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 tracking-widest uppercase">
          <p>© {new Date().getFullYear()} Flourish Salon By Aqsa Danish. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">Elegance Redefined</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
