import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Compass, Sparkles, BookOpen } from 'lucide-react';
import { CHEF_PROFILE } from '../data/restaurantData';

export default function AboutChef() {
  const [activeTab, setActiveTab] = useState<'philosophy' | 'timeline' | 'awards'>('philosophy');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="chef" className="bg-[#050505] text-white py-24 md:py-32 border-b border-[#d4af37]/10 relative overflow-hidden">
      {/* Decorative Warm Backlight */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 bg-amber-950/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 md:mb-24">
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase block mb-3">
            CULINARY MIND
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white font-light">
            The Visionary Behind <span className="italic font-light">the Menu</span>
          </h2>
          <div className="h-[1px] w-24 bg-[#d4af37]/40 mt-6 hidden md:block" />
        </div>

        {/* Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Chef Image with Framed Luxury Borders */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start" id="chef-image-container">
            <div className="relative group p-3 border border-[#d4af37]/20 w-full max-w-sm md:max-w-md lg:max-w-none">
              {/* Outer floating golden frame corner hooks */}
              <div className="absolute -top-1 -left-1 w-4 h-4 border-t border-l border-[#d4af37]" />
              <div className="absolute -top-1 -right-1 w-4 h-4 border-t border-r border-[#d4af37]" />
              <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b border-l border-[#d4af37]" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b border-r border-[#d4af37]" />

              <div className="overflow-hidden bg-[#121212]">
                <img
                  src={CHEF_PROFILE.image}
                  alt={CHEF_PROFILE.name}
                  className="w-full aspect-[4/5] object-cover object-center filter grayscale contrast-115 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                  id="chef-photo"
                />
              </div>

              {/* Caption Overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-black/85 backdrop-blur-sm border border-[#d4af37]/20 p-4 text-center">
                <p className="font-serif text-lg tracking-wide text-white font-medium">{CHEF_PROFILE.name}</p>
                <p className="font-mono text-[10px] tracking-widest text-[#d4af37] uppercase mt-1">{CHEF_PROFILE.title}</p>
              </div>
            </div>
          </div>

          {/* Chef Interactive Details & Story */}
          <div className="lg:col-span-7 flex flex-col" id="chef-tabs-panel">
            
            {/* Interactive Tabs Menu */}
            <div className="flex border-b border-white/10 mb-8 overflow-x-auto whitespace-nowrap no-scrollbar">
              <button
                onClick={() => setActiveTab('philosophy')}
                className={`py-4 px-1 font-mono text-[11px] tracking-[0.2em] uppercase mr-8 border-b transition-colors relative cursor-pointer ${
                  activeTab === 'philosophy' ? 'text-[#d4af37] border-[#d4af37]' : 'text-gray-400 hover:text-white border-transparent'
                }`}
                id="chef-tab-philosophy"
              >
                <div className="flex items-center gap-2">
                  <Compass className="h-3.5 w-3.5" />
                  <span>PHILOSOPHY</span>
                </div>
              </button>
              
              <button
                onClick={() => setActiveTab('timeline')}
                className={`py-4 px-1 font-mono text-[11px] tracking-[0.2em] uppercase mr-8 border-b transition-colors relative cursor-pointer ${
                  activeTab === 'timeline' ? 'text-[#d4af37] border-[#d4af37]' : 'text-gray-400 hover:text-white border-transparent'
                }`}
                id="chef-tab-timeline"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>THE JOURNEY</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('awards')}
                className={`py-4 px-1 font-mono text-[11px] tracking-[0.2em] uppercase border-b transition-colors relative cursor-pointer ${
                  activeTab === 'awards' ? 'text-[#d4af37] border-[#d4af37]' : 'text-gray-400 hover:text-white border-transparent'
                }`}
                id="chef-tab-awards"
              >
                <div className="flex items-center gap-2">
                  <Trophy className="h-3.5 w-3.5" />
                  <span>ACCOLADES</span>
                </div>
              </button>
            </div>

            {/* Tab content viewer */}
            <div className="min-h-[280px]">
              <AnimatePresence mode="wait">
                {activeTab === 'philosophy' && (
                  <motion.div
                    key="philosophy"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-6"
                  >
                    <motion.div variants={itemVariants} className="relative">
                      <span className="absolute -top-8 -left-4 font-serif text-7xl text-[#d4af37]/10 pointer-events-none">“</span>
                      <p className="font-serif italic text-lg md:text-xl text-[#d4af37]/90 leading-relaxed font-light pl-4 pt-2">
                        {CHEF_PROFILE.philosophy}
                      </p>
                    </motion.div>

                    <motion.p variants={itemVariants} className="text-gray-300 font-serif text-sm md:text-base leading-relaxed tracking-wide pt-4">
                      {CHEF_PROFILE.bio}
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex gap-4 items-center mt-4">
                      <div className="h-8 w-8 bg-[#121212] border border-[#d4af37]/30 flex items-center justify-center">
                        <Sparkles className="h-4 w-4 text-[#d4af37]" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-widest text-[#d4af37] uppercase">CULINARY MOTTO</p>
                        <p className="font-serif text-xs text-gray-400 tracking-wide">"Nothing is added unless it commands a purpose."</p>
                      </div>
                    </motion.div>
                  </motion.div>
                )}

                {activeTab === 'timeline' && (
                  <motion.div
                    key="timeline"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="border-l border-[#d4af37]/30 pl-4 space-y-6">
                      {CHEF_PROFILE.timeline.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="relative"
                        >
                          <div className="absolute -left-[21px] top-1 h-2 w-2 rounded-full bg-[#d4af37] border border-black ring-4 ring-black" />
                          <span className="font-mono text-[10px] tracking-[0.2em] text-[#d4af37] uppercase font-bold">
                            {item.year}
                          </span>
                          <p className="font-serif text-sm text-gray-300 leading-relaxed tracking-wide mt-1">
                            {item.event}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'awards' && (
                  <motion.div
                    key="awards"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {CHEF_PROFILE.awards.map((award, idx) => (
                      <motion.div
                        key={idx}
                        variants={itemVariants}
                        className="bg-[#121212] border border-white/5 p-4 flex gap-3 items-start hover:border-[#d4af37]/30 transition-all duration-300"
                      >
                        <Trophy className="h-4.5 w-4.5 text-[#d4af37] shrink-0 mt-0.5" />
                        <span className="font-serif text-sm text-gray-200 tracking-wide leading-snug">
                          {award}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
