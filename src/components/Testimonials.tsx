import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '../data/restaurantData';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[currentIndex];

  return (
    <section id="testimonials" className="bg-[#050505] text-white py-24 md:py-32 border-b border-[#d4af37]/10 relative overflow-hidden">
      {/* Visual glowing layout behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#d4af37]/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        {/* Section Header */}
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase block mb-3">
          CRITICAL ACCLAIM
        </span>
        <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white font-light mb-16">
          The Culinary <span className="italic font-light">Endorsements</span>
        </h2>

        {/* Testimonials Slide Frame */}
        <div className="min-h-[300px] flex items-center justify-center" id="testimonial-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReview.id}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
              id={`testimonial-slide-${currentReview.id}`}
            >
              <Quote className="h-10 w-10 text-[#d4af37]/20 mb-8 transform -scale-x-100" />
              
              {/* Rating stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-[#d4af37] text-[#d4af37]" />
                ))}
              </div>

              {/* Main quote */}
              <blockquote className="font-serif text-lg md:text-2xl text-gray-200 leading-relaxed font-light tracking-wide max-w-2xl mb-8">
                “{currentReview.content}”
              </blockquote>

              {/* Author & Source info */}
              <cite className="not-italic flex flex-col items-center">
                <span className="font-serif text-sm md:text-base text-white tracking-wide font-medium">{currentReview.author}</span>
                <span className="font-mono text-[10px] tracking-widest text-[#d4af37] uppercase mt-1">{currentReview.role}</span>
                <span className="font-sans text-[11px] text-gray-500 mt-2 border-t border-white/10 pt-2 px-4">
                  {currentReview.source} — {currentReview.date}
                </span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-6 mt-12" id="testimonial-controllers">
          <button
            onClick={prevSlide}
            className="w-10 h-10 border border-white/10 hover:border-[#d4af37] text-gray-400 hover:text-white transition-all flex items-center justify-center cursor-pointer rounded-none"
            aria-label="Previous critic testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <div className="flex gap-2">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1 transition-all ${
                  currentIndex === idx ? 'w-6 bg-[#d4af37]' : 'w-2 bg-gray-700'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-10 h-10 border border-white/10 hover:border-[#d4af37] text-gray-400 hover:text-white transition-all flex items-center justify-center cursor-pointer rounded-none"
            aria-label="Next critic testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
