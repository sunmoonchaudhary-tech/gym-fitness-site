import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutChef from './components/AboutChef';
import ReservationSection from './components/ReservationSection';
import GallerySection from './components/GallerySection';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import SEO from './components/SEO';
import NotificationToast, { Toast } from './components/NotificationToast';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  // Custom tasting planner shared states
  const [selectedCustomItemIds, setSelectedCustomItemIds] = useState<string[]>([]);
  const [customMenuPrice, setCustomMenuPrice] = useState<number>(0);

  // Scroll spy to update Navbar active indicator on user scroll
  useEffect(() => {
    const sections = ['home', 'menu', 'chef', 'reservation', 'gallery', 'testimonials', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Fire once initially to align on refresh
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = 'toast_' + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  const handleRemoveToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCustomMenuCreated = (itemIds: string[], totalPrice: number) => {
    setSelectedCustomItemIds(itemIds);
    setCustomMenuPrice(totalPrice);
    if (itemIds.length === 4) {
      handleAddToast('Congratulations! A fully curated 4-course sensory tasting experience has been integrated into your session.', 'success');
    }
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-[#d4af37]/30 selection:text-[#d4af37]">
      {/* Search Engine Optimization meta injectors */}
      <SEO />

      {/* Exquisite Sticky Translucent Navigation Header */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Structural Layout Sections */}
      <main>
        {/* HERO landing deck */}
        <Hero onNavigate={handleNavigate} />

        {/* CULINARY MENU listings & custom builder */}
        <MenuSection
          onCustomMenuCreated={handleCustomMenuCreated}
          selectedCustomItemIds={selectedCustomItemIds}
        />

        {/* CHEF story & awards profiles */}
        <AboutChef />

        {/* RESERVATIONS online table map registry */}
        <ReservationSection
          onAddToast={handleAddToast}
          selectedCustomItemIds={selectedCustomItemIds}
          customMenuPrice={customMenuPrice}
        />

        {/* GALLERY luxury photography lightboxes */}
        <GallerySection />

        {/* CRITIC TESTIMONIALS testimonials slide sliders */}
        <Testimonials />

        {/* CONTACT forms, newsletter lists & google maps card */}
        <ContactSection onAddToast={handleAddToast} />
      </main>

      {/* Universal Luxury Notifications Toasts stack */}
      <NotificationToast toasts={toasts} onClose={handleRemoveToast} />
    </div>
  );
}
