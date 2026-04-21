import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../store/useStore';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Portal', path: '/portal' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const setCurrentView = useStore((state) => state.setCurrentView);

  useEffect(() => {
    const path = location.pathname;
    if (path === '/') setCurrentView('home');
    else if (path === '/about') setCurrentView('about');
    else if (path === '/services') setCurrentView('services');
    else if (path === '/portal') setCurrentView('contact');
    
    setIsOpen(false);
  }, [location, setCurrentView]);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-8">
      <nav className="max-w-7xl mx-auto flex justify-between items-center glass-panel rounded-full px-8 py-4 shadow-sm">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="clinical-gradient p-2 rounded-full text-white group-hover:scale-110 transition-transform">
            <Activity size={24} />
          </div>
          <span className="font-sans text-xl font-bold tracking-tight text-gray-900 uppercase">
            NEXUS<span className="text-medical-teal font-bold">CLINICAL</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <Link 
                to={link.path}
                className={`text-sm font-medium uppercase tracking-widest hover:text-medical-teal transition-colors ${
                  location.pathname === link.path ? 'text-medical-teal' : 'text-gray-500'
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Call to Action */}
        <Link 
          to="/portal" 
          className="hidden md:block border border-teal-600 text-teal-700 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-tight hover:bg-teal-600 hover:text-white transition-all"
        >
          Book Consult
        </Link>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-6 right-6 mt-4 bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 md:hidden z-50"
          >
            <ul className="flex flex-col gap-6 text-center">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path}
                    className="text-2xl font-serif text-gray-900 py-2 block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  to="/portal" 
                  className="bg-medical-teal text-white w-full py-4 rounded-2xl block text-sm font-bold uppercase tracking-widest"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
