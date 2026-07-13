import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Menu', id: 'menu' },
    { name: 'Chef', id: 'chef' },
    { name: 'Reservation', id: 'reservation' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <nav
        id="main-navigation"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-md border-[#d4af37]/20 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
            : 'bg-gradient-to-b from-black/80 to-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <div 
            onClick={() => handleLinkClick('home')} 
            className="cursor-pointer group flex flex-col items-start"
            id="brand-logo"
          >
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-lg md:text-xl tracking-[0.18em] text-white group-hover:text-[#d4af37] transition-colors duration-300">
                {RESTAURANT_INFO.name.toUpperCase()}
              </span>
            </div>
            
            {/* Michelin Stars Indicator */}
            <div className="flex items-center gap-0.5 mt-0.5 pl-0.5">
              {[...Array(RESTAURANT_INFO.stars)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-[#d4af37] text-[#d4af37]" />
              ))}
              <span className="text-[9px] font-mono tracking-[0.15em] text-[#d4af37]/80 uppercase ml-1.5">
                Paris
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8" id="desktop-menu">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="relative py-2 font-mono text-[11px] tracking-[0.25em] uppercase text-gray-300 hover:text-[#d4af37] transition-colors duration-300 text-left"
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#d4af37]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Reserve CTA */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleLinkClick('reservation')}
              className="px-6 py-2.5 border border-[#d4af37]/60 text-[#d4af37] font-mono text-[10px] tracking-[0.2em] uppercase rounded-none hover:bg-[#d4af37] hover:text-black transition-all duration-500 cursor-pointer"
              id="reserve-nav-btn"
            >
              RESERVE A TABLE
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-[#d4af37] transition-colors p-1"
            aria-label="Toggle menu"
            id="mobile-menu-trigger"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-black/98 backdrop-blur-lg flex flex-col justify-center px-12 md:px-24"
            id="mobile-drawer"
          >
            {/* Background design accents */}
            <div className="absolute inset-x-0 bottom-12 flex justify-center opacity-10">
              <span className="font-serif text-7xl tracking-widest text-center text-white">L'AMBROISIE</span>
            </div>

            <div className="flex flex-col gap-6 text-left">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleLinkClick(link.id)}
                  className={`font-serif text-2xl md:text-3xl tracking-widest text-left ${
                    activeSection === link.id ? 'text-[#d4af37]' : 'text-gray-300 hover:text-[#d4af37]'
                  } transition-colors`}
                >
                  {link.name.toUpperCase()}
                </motion.button>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="h-[1px] bg-[#d4af37]/20 my-4"
              />

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (navLinks.length + 1) * 0.05 }}
                onClick={() => handleLinkClick('reservation')}
                className="w-full py-4 border border-[#d4af37] text-[#d4af37] font-mono text-xs tracking-[0.25em] uppercase hover:bg-[#d4af37] hover:text-black transition-all duration-500"
                id="mobile-reserve-btn"
              >
                BOOK SECURELY ONLINE
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
