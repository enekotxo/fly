import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            <Logo 
              className="h-12 w-auto" 
              light={!scrolled && location.pathname === '/'} 
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`font-medium hover:text-brand-primary transition-colors ${!scrolled && location.pathname === '/' ? 'text-white' : 'text-brand-dark'}`}>Accueil</Link>
            <div className="relative group">
              <button className={`flex items-center gap-1 font-medium hover:text-brand-primary transition-colors ${!scrolled && location.pathname === '/' ? 'text-white' : 'text-brand-dark'}`}>
                Services <ChevronDown size={16} />
              </button>
              <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl py-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all translate-y-2 group-hover:translate-y-0 border border-gray-100">
                <Link to="/services/demenagement" className="block px-6 py-2 hover:bg-gray-50 hover:text-brand-primary">Déménagement</Link>
                <Link to="/services/nettoyage" className="block px-6 py-2 hover:bg-gray-50 hover:text-brand-primary">Nettoyage Fin de Bail</Link>
                <Link to="/services/debarras" className="block px-6 py-2 hover:bg-gray-50 hover:text-brand-primary">Débarras</Link>
              </div>
            </div>
            <Link to="/contact" className={`font-medium hover:text-brand-primary transition-colors ${!scrolled && location.pathname === '/' ? 'text-white' : 'text-brand-dark'}`}>Contact</Link>
            
            <a href="tel:+41790000000" className="flex items-center gap-2 bg-brand-primary text-white px-5 py-2.5 rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-brand-primary/20">
              <Phone size={18} />
              <span>079 000 00 00</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden p-2 ${!scrolled && location.pathname === '/' ? 'text-white' : 'text-brand-dark'}`}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <Link to="/" className="block text-lg font-semibold">Accueil</Link>
              <div className="space-y-2 pl-4 border-l-2 border-brand-primary">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Nos Services</p>
                <Link to="/services/demenagement" className="block py-1">Déménagement</Link>
                <Link to="/services/nettoyage" className="block py-1">Nettoyage Fin de Bail</Link>
                <Link to="/services/debarras" className="block py-1">Débarras</Link>
              </div>
              <Link to="/contact" className="block text-lg font-semibold">Contact</Link>
              <a href="tel:+41790000000" className="flex items-center justify-center gap-2 bg-brand-primary text-white py-4 rounded-xl font-bold">
                <Phone size={20} />
                <span>Appeler maintenant</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
