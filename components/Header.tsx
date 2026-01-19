
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT_INFO } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Bridal Gallery', path: '/gallery' },
    { name: 'Book Appointment', path: '/book' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex flex-col items-center">
             <span className={`text-2xl md:text-3xl font-serif tracking-tighter ${isScrolled ? 'text-plum' : 'text-plum'}`}>FLOURISH</span>
             <span className={`text-[8px] md:text-[10px] uppercase tracking-[0.2em] font-medium -mt-1 ${isScrolled ? 'text-gold-500' : 'text-gold-500'}`}>Salon By Aqsa Danish</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm uppercase tracking-widest font-medium transition-colors hover:text-gold-500 ${
                  location.pathname === link.path ? 'text-gold-500' : isScrolled ? 'text-gray-800' : 'text-gray-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              to="/book"
              className="bg-plum text-white px-6 py-2 rounded-sm text-sm uppercase tracking-widest hover:bg-plum-dark transition-all duration-300 shadow-lg"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-plum"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white lg:hidden flex flex-col items-center justify-center space-y-8"
          >
            <button
              className="absolute top-6 right-6 p-2 text-plum"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-2xl font-serif tracking-widest ${
                  location.pathname === link.path ? 'text-gold-500' : 'text-plum'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-8 flex flex-col items-center space-y-4">
              <Link
                to="/book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-plum text-white px-10 py-3 rounded-sm text-lg uppercase tracking-widest hover:bg-plum-dark transition-all duration-300 shadow-lg"
              >
                Book Now
              </Link>
              <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center text-plum font-medium">
                <Phone className="w-5 h-5 mr-2" />
                {CONTACT_INFO.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
