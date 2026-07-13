import { motion } from 'motion/react';
import { Star, ChevronDown } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden py-24"
    >
      {/* Immersive Parallax Fine Dining Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/70 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 z-10" />
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80"
          alt="L'Ambroisie de l'Or Fine Dining"
          className="w-full h-full object-cover object-center opacity-45 scale-105 filter brightness-95 contrast-105"
          referrerPolicy="no-referrer"
          id="hero-bg-img"
        />
      </div>

      {/* Decorative Warm Lighting Glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-950/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Top Michelin Plaque Accent */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-2 mb-8"
          id="michelin-award-badge"
        >
          <div className="flex items-center gap-1.5 bg-[#121212]/90 border border-[#d4af37]/30 px-5 py-2">
            {[...Array(RESTAURANT_INFO.stars)].map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-[#d4af37] text-[#d4af37] animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
            ))}
            <span className="text-[10px] font-mono tracking-[0.25em] text-white uppercase pl-2">
              THREE MICHELIN STARS
            </span>
          </div>
        </motion.div>

        {/* Elegant Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-[#d4af37] font-mono text-[11px] md:text-xs tracking-[0.4em] uppercase mb-4 pl-1"
          id="hero-tagline"
        >
          {RESTAURANT_INFO.tagline}
        </motion.p>

        {/* Main Display Headline */}
        <div className="overflow-hidden mb-6 py-2">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-6xl md:text-8xl tracking-tight text-white font-light leading-[1.05]"
            id="hero-main-title"
          >
            L'Ambroisie <br className="hidden sm:inline" />
            <span className="font-serif italic text-[#d4af37] font-light">de l'Or</span>
          </motion.h1>
        </div>

        {/* Short luxury-grade descriptive text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-300 font-serif text-sm md:text-base max-w-xl leading-relaxed tracking-wide mb-10 text-center"
          id="hero-subtext"
        >
          An extraordinary culinary sanctuary nestled in the heart of Paris, where architectural mathematical precision meets the visceral poetry of raw flavor.
        </motion.p>

        {/* Elegant CTA Action Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
          id="hero-cta-buttons"
        >
          <button
            onClick={() => onNavigate('reservation')}
            className="w-full sm:w-auto px-10 py-4 bg-[#d4af37] text-black font-mono text-[11px] tracking-[0.25em] uppercase hover:bg-white transition-all duration-500 cursor-pointer rounded-none font-medium shadow-[0_4px_20px_rgba(212,175,55,0.15)]"
          >
            SECURE A TABLE
          </button>
          
          <button
            onClick={() => onNavigate('menu')}
            className="w-full sm:w-auto px-10 py-4 border border-white/20 text-white font-mono text-[11px] tracking-[0.25em] uppercase hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-500 cursor-pointer rounded-none"
          >
            EXPLORE THE MENU
          </button>
        </motion.div>

        {/* Elegant Bottom Details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-2 text-gray-500 hover:text-[#d4af37] transition-colors duration-300 cursor-pointer"
          onClick={() => onNavigate('menu')}
          id="scroll-indicator"
        >
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase">
            SCROLL TO BEGIN EXPERIENCE
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      </div>

      {/* Structural Accent Lines */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/10 via-transparent to-white/10 hidden lg:block" />
      <div className="absolute right-6 md:right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/10 via-transparent to-white/10 hidden lg:block" />
    </section>
  );
}
