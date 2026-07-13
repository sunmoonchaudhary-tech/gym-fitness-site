import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Wine, ChevronRight, Check, Plus, Trash2, Heart, ShieldAlert } from 'lucide-react';
import { MENU_ITEMS, TASTING_EXPERIENCES } from '../data/restaurantData';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onCustomMenuCreated: (customItemIds: string[], totalPrice: number) => void;
  selectedCustomItemIds: string[];
}

export default function MenuSection({ onCustomMenuCreated, selectedCustomItemIds }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'tasting' | 'starter' | 'main' | 'dessert' | 'wine'>('tasting');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'vegetarian' | 'gf'>('all');

  // Custom 4-Course Planner state (1 Starter, 1 Main, 1 Dessert, 1 Wine)
  const [planner, setPlanner] = useState<{
    starter: MenuItem | null;
    main: MenuItem | null;
    dessert: MenuItem | null;
    wine: MenuItem | null;
  }>({
    starter: null,
    main: null,
    dessert: null,
    wine: null,
  });

  const handleAddToPlanner = (item: MenuItem) => {
    const category = item.category;
    setPlanner((prev) => {
      const updated = { ...prev, [category]: item };
      
      // Calculate selected IDs for parenting booking link
      const ids: string[] = [];
      if (updated.starter) ids.push(updated.starter.id);
      if (updated.main) ids.push(updated.main.id);
      if (updated.dessert) ids.push(updated.dessert.id);
      if (updated.wine) ids.push(updated.wine.id);
      
      const price = calculatePlannerPrice(updated);
      onCustomMenuCreated(ids, price);

      return updated;
    });
  };

  const handleRemoveFromPlanner = (category: 'starter' | 'main' | 'dessert' | 'wine') => {
    setPlanner((prev) => {
      const updated = { ...prev, [category]: null };
      
      const ids: string[] = [];
      if (updated.starter) ids.push(updated.starter.id);
      if (updated.main) ids.push(updated.main.id);
      if (updated.dessert) ids.push(updated.dessert.id);
      if (updated.wine) ids.push(updated.wine.id);
      
      const price = calculatePlannerPrice(updated);
      onCustomMenuCreated(ids, price);

      return updated;
    });
  };

  const calculatePlannerPrice = (currentPlanner: typeof planner) => {
    let base = 0;
    if (currentPlanner.starter) base += currentPlanner.starter.price;
    if (currentPlanner.main) base += currentPlanner.main.price;
    if (currentPlanner.dessert) base += currentPlanner.dessert.price;
    if (currentPlanner.wine) base += currentPlanner.wine.price;
    // Bundle discount of 15% for curating a 4-course menu
    const isFullHouse = currentPlanner.starter && currentPlanner.main && currentPlanner.dessert && currentPlanner.wine;
    return isFullHouse ? Math.round(base * 0.85) : base;
  };

  const currentPlannerPrice = calculatePlannerPrice(planner);

  const filteredItems = MENU_ITEMS.filter((item) => {
    // Category match
    if (item.category !== activeCategory) return false;
    
    // Dietary filter
    if (dietaryFilter === 'vegetarian') {
      return item.tags.some(t => t.toLowerCase().includes('vegetarian') || t.toLowerCase().includes('vegan'));
    }
    if (dietaryFilter === 'gf') {
      return item.tags.some(t => t.toLowerCase().includes('gluten-free') || t.toLowerCase().includes('gf'));
    }
    return true;
  });

  return (
    <section id="menu" className="bg-black text-white py-24 md:py-32 border-b border-[#d4af37]/10 relative">
      {/* Structural side layout backgrounds */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#030303] -z-10 border-l border-white/5 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24">
          <div className="text-left">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase block mb-3">
              LA CARTE DE PRESTIGE
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white font-light">
              Gastronomic <span className="italic font-light">Compositions</span>
            </h2>
          </div>
          
          {/* Categories Navigation Bar */}
          <div className="flex flex-wrap gap-2 md:gap-4 mt-8 md:mt-0" id="menu-tabs">
            {(['tasting', 'starter', 'main', 'dessert', 'wine'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  // Reset dietary filter when moving to wine or tasting to prevent empty state
                  if (cat === 'wine' || cat === 'tasting') setDietaryFilter('all');
                }}
                className={`px-4 md:px-6 py-2 border font-mono text-[10px] md:text-[11px] tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'border-[#d4af37] text-black bg-[#d4af37]'
                    : 'border-white/10 text-gray-400 hover:text-white hover:border-white/25 bg-transparent'
                }`}
                id={`menu-tab-${cat}`}
              >
                {cat === 'tasting' ? 'Tasting Menus' : `${cat}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Inner layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Menu Listing (Cols 1-8) */}
          <div className="lg:col-span-8 flex flex-col" id="menu-list-container">
            
            {/* Dietary Sub-Filters - only show for food courses */}
            {activeCategory !== 'wine' && activeCategory !== 'tasting' && (
              <div className="flex gap-3 mb-8" id="menu-dietary-filters">
                <button
                  onClick={() => setDietaryFilter('all')}
                  className={`px-3 py-1 font-mono text-[9px] tracking-wider uppercase border ${
                    dietaryFilter === 'all' ? 'border-[#d4af37]/60 text-[#d4af37]' : 'border-white/5 text-gray-500 hover:text-gray-300'
                  }`}
                >
                  All Dishes
                </button>
                <button
                  onClick={() => setDietaryFilter('vegetarian')}
                  className={`px-3 py-1 font-mono text-[9px] tracking-wider uppercase border ${
                    dietaryFilter === 'vegetarian' ? 'border-[#d4af37]/60 text-[#d4af37]' : 'border-white/5 text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Vegetarian
                </button>
                <button
                  onClick={() => setDietaryFilter('gf')}
                  className={`px-3 py-1 font-mono text-[9px] tracking-wider uppercase border ${
                    dietaryFilter === 'gf' ? 'border-[#d4af37]/60 text-[#d4af37]' : 'border-white/5 text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Gluten-Free
                </button>
              </div>
            )}

            <AnimatePresence mode="wait">
              {/* Tasting Menu View */}
              {activeCategory === 'tasting' && (
                <motion.div
                  key="tasting-menus"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-12"
                >
                  {TASTING_EXPERIENCES.map((exp) => (
                    <div
                      key={exp.id}
                      className="bg-[#0c0c0c] border border-white/5 p-8 md:p-12 hover:border-[#d4af37]/20 transition-all duration-500 relative group"
                    >
                      <div className="absolute top-0 right-0 w-16 h-[1px] bg-gradient-to-r from-transparent to-[#d4af37]/40" />
                      
                      <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-6">
                        <h3 className="font-serif text-xl md:text-2xl text-white group-hover:text-[#d4af37] transition-colors">
                          {exp.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-2 md:mt-0">
                          <span className="font-mono text-[#d4af37] text-lg font-light">€{exp.price}</span>
                          <span className="font-mono text-gray-500 text-[10px] uppercase">/ Person</span>
                        </div>
                      </div>

                      <p className="font-serif italic text-sm text-gray-400 max-w-2xl mb-8 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="h-[1px] bg-white/10 my-6" />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3.5">
                        {exp.courses.map((course, idx) => (
                          <div key={idx} className="flex gap-4 items-baseline group/item">
                            <span className="font-mono text-[#d4af37] text-[10px] w-6 shrink-0 tracking-widest">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="font-serif text-sm text-gray-300 group-hover/item:text-white transition-colors">
                              {course}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* A la Carte & Wine View */}
              {activeCategory !== 'tasting' && (
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-10"
                >
                  {filteredItems.length === 0 ? (
                    <div className="border border-dashed border-white/10 p-12 text-center">
                      <p className="font-serif text-sm text-gray-500">No compositions match the selected filters.</p>
                    </div>
                  ) : (
                    filteredItems.map((item) => {
                      const isAddedToPlanner = 
                        planner.starter?.id === item.id ||
                        planner.main?.id === item.id ||
                        planner.dessert?.id === item.id ||
                        planner.wine?.id === item.id;

                      return (
                        <div
                          key={item.id}
                          className="flex flex-col md:flex-row items-start md:items-center gap-6 border-b border-white/5 pb-10 group relative"
                        >
                          {/* Dish Image */}
                          <div className="w-full md:w-32 aspect-square shrink-0 bg-[#0c0c0c] overflow-hidden border border-white/10 p-1 hover:border-[#d4af37]/30 transition-all duration-500">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Details */}
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                              <div className="flex items-center gap-3">
                                <h4 className="font-serif text-base md:text-lg text-white group-hover:text-[#d4af37] transition-colors font-medium">
                                  {item.name}
                                </h4>
                                {item.tags.map((t, idx) => (
                                  <span
                                    key={idx}
                                    className="px-1.5 py-0.5 border border-[#d4af37]/20 text-[#d4af37] font-mono text-[8px] uppercase tracking-wider"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                              <span className="font-mono text-[#d4af37] text-base font-light">€{item.price}</span>
                            </div>

                            <p className="font-serif text-xs md:text-sm text-gray-400 leading-relaxed max-w-2xl">
                              {item.description}
                            </p>

                            {/* Sommelier Suggestion / Extra labels */}
                            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 items-center">
                              {item.pairing && (
                                <div className="flex items-center gap-1.5 text-xs text-amber-100/60 font-mono">
                                  <Wine className="h-3 w-3 text-[#d4af37]/80" />
                                  <span className="text-[9px] uppercase tracking-wider">Pairing:</span>
                                  <span className="font-serif italic text-gray-300">{item.pairing}</span>
                                </div>
                              )}
                              
                              {item.dietaryNotes && (
                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                  <ShieldAlert className="h-3 w-3" />
                                  <span className="text-[10px] font-sans">{item.dietaryNotes}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Quick Add to Custom Tasting Experince Builder */}
                          <div className="mt-4 md:mt-0 shrink-0">
                            <button
                              onClick={() => handleAddToPlanner(item)}
                              disabled={isAddedToPlanner}
                              className={`px-4 py-2 border font-mono text-[9px] tracking-widest uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                                isAddedToPlanner
                                  ? 'border-emerald-500/40 text-emerald-400 bg-emerald-950/20'
                                  : 'border-[#d4af37]/40 text-[#d4af37] hover:bg-[#d4af37] hover:text-black hover:border-transparent'
                              }`}
                            >
                              {isAddedToPlanner ? (
                                <>
                                  <Check className="h-3 w-3" />
                                  <span>ADDED</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3 w-3" />
                                  <span>ADD COURSE</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Custom Tasting Menu Builder Sidebar (Cols 9-12) */}
          <div className="lg:col-span-4" id="custom-tasting-builder">
            <div className="bg-[#0c0c0c] border border-[#d4af37]/20 p-6 md:p-8 sticky top-28 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-4 w-4 text-[#d4af37]" />
                <h3 className="font-serif text-lg tracking-wide text-white">Curate Custom Tasting</h3>
              </div>

              <p className="font-serif text-xs text-gray-400 leading-relaxed mb-6">
                Design a bespoke 4-course sensory experience. Add one item from each course to unlock a <span className="text-[#d4af37]">15% bundle discount</span>.
              </p>

              {/* Course Slots */}
              <div className="space-y-4 mb-6">
                {/* Starter Slot */}
                <div className="border border-white/5 bg-black/40 p-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[9px] tracking-widest text-[#d4af37] uppercase">01. STARTER</span>
                    {planner.starter && (
                      <button
                        onClick={() => handleRemoveFromPlanner('starter')}
                        className="text-gray-500 hover:text-rose-400 transition-colors p-0.5"
                        aria-label="Remove starter"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  {planner.starter ? (
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-sm text-gray-200 line-clamp-1">{planner.starter.name}</span>
                      <span className="font-mono text-xs text-[#d4af37]/80 pl-2">€{planner.starter.price}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveCategory('starter')}
                      className="w-full py-2.5 border border-dashed border-white/10 hover:border-[#d4af37]/30 text-gray-500 hover:text-gray-300 font-mono text-[9px] tracking-wider uppercase transition-colors text-center"
                    >
                      + Choose a Starter
                    </button>
                  )}
                </div>

                {/* Main Slot */}
                <div className="border border-white/5 bg-black/40 p-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[9px] tracking-widest text-[#d4af37] uppercase">02. MAIN COURSE</span>
                    {planner.main && (
                      <button
                        onClick={() => handleRemoveFromPlanner('main')}
                        className="text-gray-500 hover:text-rose-400 transition-colors p-0.5"
                        aria-label="Remove main"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  {planner.main ? (
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-sm text-gray-200 line-clamp-1">{planner.main.name}</span>
                      <span className="font-mono text-xs text-[#d4af37]/80 pl-2">€{planner.main.price}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveCategory('main')}
                      className="w-full py-2.5 border border-dashed border-white/10 hover:border-[#d4af37]/30 text-gray-500 hover:text-gray-300 font-mono text-[9px] tracking-wider uppercase transition-colors text-center"
                    >
                      + Choose a Main Course
                    </button>
                  )}
                </div>

                {/* Wine Slot */}
                <div className="border border-white/5 bg-black/40 p-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[9px] tracking-widest text-[#d4af37] uppercase">03. WINE PAIRING</span>
                    {planner.wine && (
                      <button
                        onClick={() => handleRemoveFromPlanner('wine')}
                        className="text-gray-500 hover:text-rose-400 transition-colors p-0.5"
                        aria-label="Remove wine"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  {planner.wine ? (
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-sm text-gray-200 line-clamp-1">{planner.wine.name}</span>
                      <span className="font-mono text-xs text-[#d4af37]/80 pl-2">€{planner.wine.price}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveCategory('wine')}
                      className="w-full py-2.5 border border-dashed border-white/10 hover:border-[#d4af37]/30 text-gray-500 hover:text-gray-300 font-mono text-[9px] tracking-wider uppercase transition-colors text-center"
                    >
                      + Choose Fine Wine
                    </button>
                  )}
                </div>

                {/* Dessert Slot */}
                <div className="border border-white/5 bg-black/40 p-3">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[9px] tracking-widest text-[#d4af37] uppercase">04. DESSERT</span>
                    {planner.dessert && (
                      <button
                        onClick={() => handleRemoveFromPlanner('dessert')}
                        className="text-gray-500 hover:text-rose-400 transition-colors p-0.5"
                        aria-label="Remove dessert"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  {planner.dessert ? (
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-sm text-gray-200 line-clamp-1">{planner.dessert.name}</span>
                      <span className="font-mono text-xs text-[#d4af37]/80 pl-2">€{planner.dessert.price}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveCategory('dessert')}
                      className="w-full py-2.5 border border-dashed border-white/10 hover:border-[#d4af37]/30 text-gray-500 hover:text-gray-300 font-mono text-[9px] tracking-wider uppercase transition-colors text-center"
                    >
                      + Choose a Dessert
                    </button>
                  )}
                </div>
              </div>

              {/* Subtotal & Discount calculations */}
              <div className="border-t border-white/10 pt-4 space-y-2">
                {planner.starter && planner.main && planner.dessert && planner.wine && (
                  <div className="flex justify-between items-center text-xs text-emerald-400 font-mono">
                    <span>15% EXPERIENCE DISCOUNT:</span>
                    <span>SAVED €{Math.round((planner.starter.price + planner.main.price + planner.dessert.price + planner.wine.price) * 0.15)}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline font-serif">
                  <span className="text-sm text-gray-300">Total Price:</span>
                  <span className="text-2xl text-[#d4af37] font-light">€{currentPlannerPrice}</span>
                </div>
              </div>

              {/* Action buttons */}
              {currentPlannerPrice > 0 ? (
                <button
                  onClick={() => {
                    const scrollTarget = document.getElementById('reservation');
                    if (scrollTarget) {
                      scrollTarget.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full mt-6 py-3.5 bg-white text-black font-mono text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-300 cursor-pointer"
                >
                  ADD TO RESERVATION CARD
                </button>
              ) : (
                <p className="font-serif text-[10px] text-gray-500 text-center mt-4 italic">
                  Select courses above to build your tasting menu.
                </p>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
