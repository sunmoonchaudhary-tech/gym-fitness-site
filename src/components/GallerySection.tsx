import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'dish' | 'interior' | 'cellar'>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  return (
    <section id="gallery" className="bg-[#030303] text-white py-24 md:py-32 border-b border-[#d4af37]/10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20">
          <div className="text-left">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase block mb-3">
              VISUAL LYRICISM
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white font-light">
              Fine Dining <span className="italic font-light">Gallery</span>
            </h2>
          </div>

          {/* Gallery Filters */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0" id="gallery-filters">
            {(['all', 'dish', 'interior', 'cellar'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 border font-mono text-[9px] tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  activeFilter === filter
                    ? 'border-[#d4af37] text-[#d4af37] bg-transparent'
                    : 'border-white/5 text-gray-500 hover:text-white hover:border-white/20 bg-transparent'
                }`}
                id={`gallery-filter-${filter}`}
              >
                {filter === 'all' ? 'All' : filter === 'dish' ? 'Dishes' : filter === 'interior' ? 'Salons' : 'Wine Vaults'}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-like Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" id="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onClick={() => setLightboxItem(item)}
                className="group relative cursor-pointer overflow-hidden border border-white/5 bg-[#0a0a0a] p-2 hover:border-[#d4af37]/30 transition-all duration-500"
                id={`gallery-card-${item.id}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover filter brightness-90 contrast-[1.05] grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 group-hover:brightness-100 transition-all duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle golden corner highlights */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#d4af37]/0 group-hover:border-t group-hover:border-l group-hover:border-[#d4af37]/60 transition-all duration-500" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#d4af37]/0 group-hover:border-b group-hover:border-r group-hover:border-[#d4af37]/60 transition-all duration-500" />

                  {/* Dark hover layer with zoom icon */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                    <Maximize2 className="h-5 w-5 text-[#d4af37] transform scale-90 group-hover:scale-100 transition-transform duration-500" />
                  </div>
                </div>

                {/* Details card base */}
                <div className="p-4 flex justify-between items-baseline">
                  <div>
                    <span className="font-mono text-[8px] tracking-widest text-[#d4af37] uppercase mb-1 block">
                      {item.category === 'dish' ? 'Gastronomy' : item.category === 'interior' ? 'Atmosphere' : 'Reserve Cellar'}
                    </span>
                    <h3 className="font-serif text-sm text-gray-200 tracking-wide group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox Modal overlay */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/98 backdrop-blur-md flex items-center justify-center p-6 md:p-12"
            id="gallery-lightbox"
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-6 right-6 text-white hover:text-[#d4af37] transition-colors p-2 z-10"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Lightbox Content Card */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-[#070707] border border-[#d4af37]/30 p-2 md:p-4 grid grid-cols-1 md:grid-cols-12 gap-6 relative shadow-2xl"
              id="lightbox-card"
            >
              <div className="md:col-span-8 bg-black overflow-hidden aspect-[4/3] flex items-center justify-center border border-white/5">
                <img
                  src={lightboxItem.url}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  id="lightbox-image"
                />
              </div>

              {/* Lightbox Metadata Column */}
              <div className="md:col-span-4 p-4 flex flex-col justify-between" id="lightbox-metadata">
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <ImageIcon className="h-4 w-4 text-[#d4af37]" />
                    <span className="font-mono text-[9px] tracking-widest text-[#d4af37] uppercase">
                      {lightboxItem.category === 'dish' ? 'CULINARY ART' : lightboxItem.category === 'interior' ? 'THE SALONS' : 'THE CRYPT CELLARS'}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl md:text-2xl text-white tracking-wide font-light">
                    {lightboxItem.title}
                  </h3>

                  <p className="font-serif text-xs text-gray-400 leading-relaxed">
                    {lightboxItem.description}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 mt-6">
                  <span className="font-mono text-[8px] tracking-wider text-gray-600 block">
                    PHOTOGRAPHY BY L'AMBROISIE MEDIA
                  </span>
                  <span className="font-sans text-[10px] text-gray-500 mt-1 block">
                    Sourced under premium fine-dining specifications.
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
