import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, Compass, ShieldCheck, HelpCircle, FileText, Trash2, CheckCircle } from 'lucide-react';
import { SEATING_AREAS, MENU_ITEMS } from '../data/restaurantData';
import { Reservation, SeatingArea, Table } from '../types';

interface ReservationSectionProps {
  onAddToast: (message: string, type: 'success' | 'error' | 'info') => void;
  selectedCustomItemIds: string[];
  customMenuPrice: number;
}

export default function ReservationSection({
  onAddToast,
  selectedCustomItemIds,
  customMenuPrice
}: ReservationSectionProps) {
  // Existing bookings in local storage
  const [existingBookings, setExistingBookings] = useState<Reservation[]>([]);
  const [showMyBookings, setShowMyBookings] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [selectedAreaId, setSelectedAreaId] = useState('area_main');
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [specialOccasion, setSpecialOccasion] = useState<'none' | 'birthday' | 'anniversary' | 'business' | 'other'>('none');
  const [dietaryRestrictions, setDietaryRestrictions] = useState('');
  const [notes, setNotes] = useState('');

  // Receipt Modal
  const [activeReceipt, setActiveReceipt] = useState<Reservation | null>(null);

  // Load existing bookings from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ambroisie_reservations');
      if (stored) {
        setExistingBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading reservations', e);
    }
  }, []);

  const selectedArea = SEATING_AREAS.find((a) => a.id === selectedAreaId) || SEATING_AREAS[0];

  // Auto-reset table when area or party size changes to maintain consistency
  useEffect(() => {
    setSelectedTable(null);
  }, [selectedAreaId, partySize]);

  const handleAreaChange = (id: string) => {
    setSelectedAreaId(id);
    setSelectedTable(null);
  };

  const handleTableSelect = (table: Table) => {
    if (table.seats < partySize) {
      onAddToast(`Table ${table.number} typically seats up to ${table.seats} guests. Please select a larger table or reduce party size.`, 'info');
    }
    setSelectedTable(table);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!name || !email || !phone || !date || !time) {
      onAddToast('Please complete all required fields to register your table reservation.', 'error');
      return;
    }

    // Prepare reservation payload
    const newReservation: Reservation = {
      id: 'res_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      name,
      email,
      phone,
      date,
      time,
      partySize,
      area: selectedArea.name,
      tableId: selectedTable ? `Table ${selectedTable.number}` : 'Assigned upon arrival',
      specialOccasion,
      dietaryRestrictions: dietaryRestrictions || 'None specified',
      notes: notes || '',
      timestamp: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    try {
      const updatedBookings = [...existingBookings, newReservation];
      localStorage.setItem('ambroisie_reservations', JSON.stringify(updatedBookings));
      setExistingBookings(updatedBookings);
      
      // Open receipt/confirmation
      setActiveReceipt(newReservation);
      onAddToast(`Reservation for ${name} confirmed! A sensory table is waiting for you.`, 'success');

      // Reset Form fields
      setName('');
      setEmail('');
      setPhone('');
      setDate('');
      setTime('');
      setPartySize(2);
      setSelectedTable(null);
      setSpecialOccasion('none');
      setDietaryRestrictions('');
      setNotes('');
    } catch (error) {
      onAddToast('Could not register reservation due to storage limit.', 'error');
    }
  };

  const handleCancelBooking = (id: string) => {
    try {
      const filtered = existingBookings.filter((b) => b.id !== id);
      localStorage.setItem('ambroisie_reservations', JSON.stringify(filtered));
      setExistingBookings(filtered);
      onAddToast('Your table reservation has been successfully cancelled.', 'info');
    } catch (e) {
      onAddToast('Could not cancel table reservation.', 'error');
    }
  };

  const customMenuItems = MENU_ITEMS.filter((m) => selectedCustomItemIds.includes(m.id));

  // Time slots for gourmet service
  const timeSlots = ['18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'];

  return (
    <section id="reservation" className="bg-[#050505] text-white py-24 md:py-32 border-b border-[#d4af37]/10 relative overflow-hidden">
      {/* Visual background decor */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-amber-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase block mb-3">
            SECURE ACQUISITION
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-white font-light">
            Online Table <span className="italic font-light">Booking</span>
          </h2>
          
          {/* Quick toggle to show existing reservations */}
          {existingBookings.length > 0 && (
            <button
              onClick={() => setShowMyBookings(!showMyBookings)}
              className="mt-6 px-5 py-2 border border-[#d4af37]/30 text-xs font-mono tracking-widest text-[#d4af37] uppercase hover:bg-[#d4af37]/10 transition-all cursor-pointer"
              id="view-my-bookings-toggle"
            >
              {showMyBookings ? 'CLOSE MY BOOKINGS PANEL' : `VIEW MY CURRENT BOOKINGS (${existingBookings.length})`}
            </button>
          )}
        </div>

        {/* Existing Reservations drawer panel */}
        <AnimatePresence>
          {showMyBookings && existingBookings.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#0b0b0b] border border-[#d4af37]/20 p-6 md:p-8 mb-12 overflow-hidden"
              id="my-bookings-container"
            >
              <h3 className="font-serif text-lg text-[#d4af37] mb-6 tracking-wide">Your Registered Reservations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {existingBookings.map((res) => (
                  <div key={res.id} className="bg-black p-5 border border-white/5 relative group">
                    <button
                      onClick={() => handleCancelBooking(res.id)}
                      className="absolute top-4 right-4 text-gray-500 hover:text-rose-400 transition-colors p-1"
                      aria-label="Cancel booking"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <p className="font-mono text-[10px] text-gray-500 tracking-wider">BOOKING ID: {res.id}</p>
                    <h4 className="font-serif text-base text-white mt-1 mb-3">{res.name}</h4>
                    <div className="space-y-1.5 text-xs text-gray-400 font-sans">
                      <p><strong className="text-gray-300">Date/Time:</strong> {res.date} at {res.time}</p>
                      <p><strong className="text-gray-300">Party Size:</strong> {res.partySize} Guests</p>
                      <p><strong className="text-gray-300">Seating Area:</strong> {res.area}</p>
                      <p><strong className="text-gray-300">Preferred Table:</strong> {res.tableId}</p>
                      {res.dietaryRestrictions && <p><strong className="text-gray-300">Dietary notes:</strong> {res.dietaryRestrictions}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive booking wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Booking Form (Cols 1-7) */}
          <form onSubmit={handleFormSubmit} className="lg:col-span-7 bg-[#0c0c0c] border border-white/5 p-8 md:p-12 space-y-6" id="booking-form">
            <h3 className="font-serif text-xl text-white mb-6 tracking-wide border-b border-white/10 pb-4">
              Reservation Parameters
            </h3>

            {/* Form Fields: Name / Email / Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">FULL NAME *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Lord Byron"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">EMAIL ADDRESS *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g., byron@gourmet.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">TELEPHONE NUMBER *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g., +33 1 23 45 67 89"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">PARTY SIZE *</label>
                <div className="flex items-center border border-white/10 bg-black">
                  <button
                    type="button"
                    onClick={() => setPartySize(Math.max(1, partySize - 1))}
                    className="p-3 text-gray-400 hover:text-white transition-colors cursor-pointer w-12"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-mono text-sm">{partySize} {partySize === 1 ? 'Guest' : 'Guests'}</span>
                  <button
                    type="button"
                    onClick={() => setPartySize(Math.min(8, partySize + 1))}
                    className="p-3 text-gray-400 hover:text-white transition-colors cursor-pointer w-12"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Form Fields: Date / Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">DATE *</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors w-full [color-scheme:dark]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">PREMIUM TIME SLOT *</label>
                <select
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors w-full cursor-pointer"
                >
                  <option value="">Select a seating time</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot} Dinner Seating</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Custom Seating Area choice */}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">SELECT SALON ENVIRONMENT *</label>
              <div className="grid grid-cols-2 gap-3" id="seating-areas-grid">
                {SEATING_AREAS.map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => handleAreaChange(area.id)}
                    className={`p-4 border text-left transition-all duration-300 flex flex-col justify-between min-h-[100px] cursor-pointer rounded-none ${
                      selectedAreaId === area.id
                        ? 'border-[#d4af37] bg-[#121212]'
                        : 'border-white/5 bg-black hover:border-white/20'
                    }`}
                  >
                    <div>
                      <h4 className="font-serif text-sm text-white font-medium">{area.name}</h4>
                      <p className="font-sans text-[10px] text-gray-500 line-clamp-2 mt-1 leading-normal">{area.description}</p>
                    </div>
                    <span className="font-mono text-[9px] text-[#d4af37] uppercase mt-2">
                      {area.premiumSurcharge === 0 ? 'Standard' : `+ €${area.premiumSurcharge} Premium`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Details: Special Occasion, Dietary, Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">SPECIAL OCCASION</label>
                <select
                  value={specialOccasion}
                  onChange={(e) => setSpecialOccasion(e.target.value as any)}
                  className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors w-full cursor-pointer"
                >
                  <option value="none">None</option>
                  <option value="birthday">Birthday Celebration</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="business">Business Engagement</option>
                  <option value="other">Other Occasion</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">DIETARY RESTRICTIONS</label>
                <input
                  type="text"
                  placeholder="e.g., No shellfish, tree nuts"
                  value={dietaryRestrictions}
                  onChange={(e) => setDietaryRestrictions(e.target.value)}
                  className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">CHEF DIRECTIVES & SPECIAL REQUESTS</label>
              <textarea
                rows={2}
                placeholder="Indicate any precise table location request or timing adjustments..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="bg-black border border-white/10 p-3 text-sm focus:border-[#d4af37] focus:outline-none transition-colors w-full resize-none"
              />
            </div>

            {/* Confirm booking button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-[#d4af37] text-black font-mono text-xs tracking-[0.25em] uppercase font-bold hover:bg-white hover:text-black transition-all duration-500 cursor-pointer rounded-none shadow-lg"
                id="submit-booking-btn"
              >
                REQUEST GASTRONOMIC RESERVATION
              </button>
            </div>
          </form>

          {/* Seating Map & Integrated Menu Summary (Cols 8-12) */}
          <div className="lg:col-span-5 space-y-8" id="interactive-map-sidebar">
            
            {/* Seating Map */}
            <div className="bg-[#0c0c0c] border border-white/5 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Compass className="h-4.5 w-4.5 text-[#d4af37]" />
                <h3 className="font-serif text-base tracking-wide text-white">Interactive Visual Floorplan</h3>
              </div>
              <p className="font-serif text-xs text-gray-400 leading-normal mb-6">
                Active in <span className="text-[#d4af37] font-medium">{selectedArea.name}</span>. Click on an available table matching your party size.
              </p>

              {/* Seating Area Visual Map Stage */}
              <div className="border border-white/10 bg-black aspect-[4/3] relative flex items-center justify-center p-4 select-none" id="visual-floorplan">
                {/* Visual grid texture */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 pointer-events-none" />

                {/* Open kitchen representation if Chef's Atelier */}
                {selectedAreaId === 'area_atelier' && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 border border-[#d4af37]/35 rounded-full flex items-center justify-center bg-amber-950/10 pointer-events-none">
                    <span className="font-mono text-[8px] text-[#d4af37] tracking-widest text-center">OPEN HEARTH KITCHEN</span>
                  </div>
                )}

                {/* Tables rendering */}
                {selectedArea.tables.map((table) => {
                  const isSelected = selectedTable?.id === table.id;
                  const isEnoughSeats = table.seats >= partySize;

                  return (
                    <button
                      key={table.id}
                      type="button"
                      onClick={() => handleTableSelect(table)}
                      style={{ left: `${table.x}%`, top: `${table.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer ${
                        isSelected
                          ? 'scale-110 z-10'
                          : 'hover:scale-105'
                      }`}
                      id={`floor-table-${table.number}`}
                    >
                      {/* Visual chairs around table */}
                      <div className="relative">
                        {/* Render chairs */}
                        {[...Array(table.seats)].map((_, i) => {
                          const angle = (i * 360) / table.seats;
                          const radius = table.seats > 4 ? 24 : 18;
                          const chairX = radius * Math.cos((angle * Math.PI) / 180);
                          const chairY = radius * Math.sin((angle * Math.PI) / 180);
                          return (
                            <div
                              key={i}
                              style={{ transform: `translate(${chairX}px, ${chairY}px)` }}
                              className={`absolute w-1.5 h-1.5 border transition-colors duration-300 ${
                                isSelected
                                  ? 'bg-[#d4af37] border-white'
                                  : isEnoughSeats
                                  ? 'bg-gray-800 border-gray-600'
                                  : 'bg-red-950/40 border-red-800/40'
                              }`}
                            />
                          );
                        })}

                        {/* Core table circle */}
                        <div
                          className={`w-10 h-10 rounded-full flex flex-col items-center justify-center border font-mono text-[9px] transition-all duration-300 ${
                            isSelected
                              ? 'bg-[#d4af37] border-white text-black font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                              : isEnoughSeats
                              ? 'bg-[#121212] border-[#d4af37]/40 text-gray-200'
                              : 'bg-[#150a0a] border-red-950 text-gray-500'
                          }`}
                        >
                          <span>T{table.number}</span>
                          <span className="text-[7px] text-gray-500">{table.seats}S</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Floorplan Map Status details */}
              <div className="mt-4 p-3 bg-black border border-white/5 text-xs font-mono flex items-center justify-between text-gray-400">
                {selectedTable ? (
                  <p className="text-gray-200">
                    Selected <strong className="text-[#d4af37]">Table {selectedTable.number}</strong> (seats {selectedTable.seats}).
                  </p>
                ) : (
                  <p className="text-gray-500 italic">No table selected. Click on map to reserve specific area.</p>
                )}
                <div className="flex gap-4 text-[9px] uppercase tracking-wide">
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 bg-[#d4af37]" />
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2.5 h-2.5 bg-black border border-[#d4af37]/40" />
                    <span>Available</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Integrated Custom Tasting Experience Bill summary */}
            {selectedCustomItemIds.length > 0 && (
              <div className="bg-[#0c0c0c] border border-[#d4af37]/35 p-6 md:p-8 relative">
                <div className="absolute top-0 right-0 w-12 h-[1px] bg-[#d4af37]" />
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="h-4.5 w-4.5 text-[#d4af37]" />
                  <h3 className="font-serif text-base text-white tracking-wide">Sensory Menu Attached</h3>
                </div>

                <div className="space-y-3.5 mb-6">
                  {customMenuItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs font-serif">
                      <span className="text-gray-300">{item.name} <span className="text-gray-500 italic">({item.category})</span></span>
                      <span className="font-mono text-[#d4af37]">€{item.price}</span>
                    </div>
                  ))}
                  
                  {/* Surcharge indicator if premium area chosen */}
                  {selectedArea.premiumSurcharge > 0 && (
                    <div className="flex justify-between text-xs font-serif border-t border-white/5 pt-3">
                      <span className="text-gray-300">{selectedArea.name} Placement Surcharge</span>
                      <span className="font-mono text-[#d4af37]">€{selectedArea.premiumSurcharge}</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#d4af37]/20 pt-4 flex justify-between items-baseline">
                  <span className="font-mono text-[10px] tracking-widest text-gray-400 uppercase">EXPERIENCE ESTIMATE</span>
                  <span className="font-serif text-2xl text-[#d4af37] font-light">€{customMenuPrice + selectedArea.premiumSurcharge}</span>
                </div>
              </div>
            )}

            {/* Guidelines info card */}
            <div className="bg-[#0d0d0d] border border-white/5 p-6 flex gap-4 items-start">
              <ShieldCheck className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5 animate-pulse" />
              <div className="space-y-1">
                <h4 className="font-serif text-xs text-white uppercase tracking-wider">Michelin Dining Protocols</h4>
                <p className="font-sans text-[11px] text-gray-400 leading-relaxed">
                  Reservations can be modified or canceled free of charge up to 48 hours prior. A formal dress code applies to all dining salons. See contact details below.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Booking Confirmation / Receipt Modal */}
      <AnimatePresence>
        {activeReceipt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-6"
            id="receipt-modal-overlay"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#0b0b0b] border border-[#d4af37] p-8 max-w-lg w-full shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto no-scrollbar relative"
              id="booking-receipt"
            >
              <div className="flex flex-col items-center text-center">
                <CheckCircle className="h-10 w-10 text-emerald-500 mb-4 animate-bounce" />
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase mb-1">RESERVATION CONFIRMED</span>
                <h3 className="font-serif text-2xl text-white tracking-wide">L'Ambroisie de l'Or</h3>
                
                {/* Decorative gold stars */}
                <div className="flex gap-0.5 my-3">
                  {[...Array(3)].map((_, i) => (
                    <span key={i} className="text-xs text-[#d4af37]">★</span>
                  ))}
                </div>

                <p className="font-sans text-[11px] text-gray-500 italic mb-6">
                  Thank you, your table request has been logged successfully into our master registry.
                </p>

                {/* Core ticket */}
                <div className="w-full bg-black border border-white/10 p-5 space-y-4 text-left font-serif text-sm">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500">Booking Reference</span>
                    <span className="font-mono text-xs text-white">{activeReceipt.id}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Guest Name</span>
                    <span className="text-white">{activeReceipt.name}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Contact Telephone</span>
                    <span className="text-white">{activeReceipt.phone}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Scheduled Session</span>
                    <span className="text-white">{activeReceipt.date} at {activeReceipt.time}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Salon Environment</span>
                    <span className="text-white">{activeReceipt.area}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Allocated Table</span>
                    <span className="text-white font-mono text-xs">{activeReceipt.tableId}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Guest Count</span>
                    <span className="text-white">{activeReceipt.partySize} {activeReceipt.partySize === 1 ? 'Guest' : 'Guests'}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Occasion / Ritual</span>
                    <span className="text-white capitalize">{activeReceipt.specialOccasion}</span>
                  </div>

                  {selectedCustomItemIds.length > 0 && (
                    <div className="border-t border-white/10 pt-4 space-y-2">
                      <p className="font-mono text-[9px] tracking-widest text-gray-400 uppercase mb-2">CUSTOM MENU DETAILED</p>
                      {customMenuItems.map((item) => (
                        <div key={item.id} className="flex justify-between text-xs font-serif text-gray-300">
                          <span>{item.name}</span>
                          <span className="font-mono text-[#d4af37]">€{item.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setActiveReceipt(null)}
                  className="w-full mt-8 py-3 bg-[#d4af37] text-black font-mono text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-white hover:text-black transition-colors cursor-pointer rounded-none"
                  id="close-receipt-btn"
                >
                  DISMISS TICKET
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
