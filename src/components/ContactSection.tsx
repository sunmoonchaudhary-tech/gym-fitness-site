import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Compass, Sparkles, Send, Check } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface ContactSectionProps {
  onAddToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

export default function ContactSection({ onAddToast }: ContactSectionProps) {
  // Contact Form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscriptionDate, setSubscriptionDate] = useState('');

  // Check if subscribed on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ambroisie_newsletter_subscriber');
      if (stored) {
        setIsSubscribed(true);
        setSubscriptionDate(stored);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderEmail || !senderMessage) {
      onAddToast('Please complete all fields to submit your inquiry.', 'error');
      return;
    }

    onAddToast(`Inquiry from ${senderName} received. Our concierge team will reach out within 12 hours.`, 'success');
    
    // Clear inputs
    setSenderName('');
    setSenderEmail('');
    setSenderSubject('');
    setSenderMessage('');
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    try {
      const dateString = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      localStorage.setItem('ambroisie_newsletter_subscriber', dateString);
      setIsSubscribed(true);
      setSubscriptionDate(dateString);
      onAddToast('Subscription confirmed! Welcome to the Michelin Culinary Registry.', 'success');
      setNewsletterEmail('');
    } catch (err) {
      onAddToast('Subscription failed.', 'error');
    }
  };

  return (
    <section id="contact" className="bg-black text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Visual glowing layout */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-950/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Contact/Newsletter Upper Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
          
          {/* Column A: Contact Details & Newsletter (Cols 1-5) */}
          <div className="lg:col-span-5 space-y-12" id="contact-column-left">
            <div>
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase block mb-3">
                CONCIERGE & ACCESS
              </span>
              <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white font-light">
                Get in <span className="italic font-light">Touch</span>
              </h2>
            </div>

            {/* Address cards */}
            <div className="space-y-6 font-serif text-sm">
              <div className="flex gap-4 items-start">
                <MapPin className="h-4.5 w-4.5 text-[#d4af37] shrink-0 mt-1" />
                <div className="space-y-1 text-gray-300">
                  <p className="font-medium text-white uppercase tracking-wider text-xs font-mono">Location</p>
                  <p>{RESTAURANT_INFO.address}</p>
                  <p className="text-xs text-gray-500 font-sans">Valet Parking is provided tableside at the entrance lobby.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone className="h-4.5 w-4.5 text-[#d4af37] shrink-0 mt-1" />
                <div className="space-y-1 text-gray-300">
                  <p className="font-medium text-white uppercase tracking-wider text-xs font-mono">Telephone</p>
                  <p className="font-mono text-xs">{RESTAURANT_INFO.phone}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Mail className="h-4.5 w-4.5 text-[#d4af37] shrink-0 mt-1" />
                <div className="space-y-1 text-gray-300">
                  <p className="font-medium text-white uppercase tracking-wider text-xs font-mono">Electronic Mail</p>
                  <p className="font-sans text-xs">{RESTAURANT_INFO.email}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Compass className="h-4.5 w-4.5 text-[#d4af37] shrink-0 mt-1" />
                <div className="space-y-1 text-gray-300">
                  <p className="font-medium text-white uppercase tracking-wider text-xs font-mono">Dining Sessions</p>
                  {RESTAURANT_INFO.hours.map((h, idx) => (
                    <div key={idx} className="text-xs">
                      <p className="text-white">{h.days}</p>
                      <p className="text-gray-400">Dinner Service: {h.dinner}</p>
                      <p className="text-gray-500 italic mt-0.5">{h.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Newsletter subscription card */}
            <div className="bg-[#0a0a0a] border border-[#d4af37]/20 p-6 md:p-8" id="newsletter-card">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-[#d4af37]" />
                <h3 className="font-serif text-base text-white">Join the Culinary Registry</h3>
              </div>
              <p className="font-serif text-xs text-gray-400 leading-relaxed mb-6">
                Receive priority notices of seasonal menu releases, gourmet masterclasses, and prestigious dining slots.
              </p>

              {isSubscribed ? (
                <div className="bg-emerald-950/20 border border-emerald-500/30 p-4 flex gap-3 items-center text-emerald-400">
                  <Check className="h-5 w-5 shrink-0" />
                  <div className="text-xs font-sans">
                    <p className="font-bold">Registered on our Registry</p>
                    <p className="text-emerald-500/70 text-[10px] mt-0.5">Subscribed on {subscriptionDate}</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="E-mail address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-black border border-white/10 p-3 text-xs flex-1 focus:border-[#d4af37] focus:outline-none text-white font-sans"
                  />
                  <button
                    type="submit"
                    className="px-5 bg-[#d4af37] text-black font-mono text-[9px] tracking-widest uppercase hover:bg-white hover:text-black transition-colors font-bold cursor-pointer shrink-0"
                  >
                    REGISTER
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column B: Contact Form (Cols 6-12) */}
          <div className="lg:col-span-7 bg-[#0c0c0c] border border-white/5 p-8 md:p-12 space-y-6 font-serif" id="contact-column-right">
            <h3 className="font-serif text-xl text-white mb-6 tracking-wide border-b border-white/10 pb-4">
              Send an Inquiry
            </h3>

            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Madam Pompadour"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">Your Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g., mail@elegance.org"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">Subject</label>
                <input
                  type="text"
                  placeholder="e.g., Private Reception booking query"
                  value={senderSubject}
                  onChange={(e) => setSenderSubject(e.target.value)}
                  className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">Your Message *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Details of your catering request, dietary consultations, or specific arrangements..."
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors w-full resize-none"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-white text-black font-mono text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-[#d4af37] hover:text-black transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  <Send className="h-3 w-3" />
                  <span>TRANSMIT MESSAGE</span>
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Beautiful Dark Filtered Google Maps Iframe */}
        <div className="w-full h-80 md:h-[400px] border border-white/10 p-1 bg-[#0a0a0a] relative group mb-16 overflow-hidden" id="google-maps-card">
          <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-md border border-[#d4af37]/30 px-4 py-2 font-serif text-xs text-white uppercase tracking-wider pointer-events-none">
            Paris Center, France — Concierge Gate
          </div>
          {/* Dark map iframe filter layer */}
          <iframe
            src="https://maps.google.com/maps?q=Rue%20de%20l%20Etoile%20Paris%20France&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full object-cover filter invert contrast-125 hue-rotate-180 brightness-75 border-none opacity-85 group-hover:opacity-105 group-hover:brightness-90 transition-all duration-700 ease-out"
            title="L'Ambroisie de l'Or Concierge Location Map"
            loading="lazy"
            allowFullScreen
          />
        </div>

        {/* Brand footer details */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row items-center justify-between text-gray-500 text-xs font-mono" id="footer-branding-block">
          <div className="flex flex-col items-center md:items-start gap-1">
            <p className="text-gray-400 font-serif tracking-wider uppercase text-sm">L'Ambroisie de l'Or</p>
            <p className="text-[10px] tracking-widest text-[#d4af37]/60 uppercase mt-0.5">SENSORY CULINARY ARCHITECTURE</p>
          </div>

          <p className="mt-4 md:mt-0 text-[10px] tracking-wide text-center">
            © {new Date().getFullYear()} L'Ambroisie de l'Or. All rights reserved. Made under Paris fine-dining protocols.
          </p>

          <p className="mt-2 md:mt-0 text-[10px] text-gray-600 font-sans">
            Dress Code strictly enforced. Valet keying available at portico.
          </p>
        </div>

      </div>
    </section>
  );
}
