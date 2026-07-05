import React, { useState } from 'react';
import { Phone, Calendar, Users, Car, Home, Layers, MapPin, Compass, ShieldCheck } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    adults: '2',
    children: '',
    rooms: '1',
    carNeeded: 'No',
    query: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Generates a pre-filled WhatsApp link with the booking inquiry details
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const message = `*Booking Inquiry - Neon Retreat Kaffergaon*%0A` +
      `📅 Check-in: ${formData.checkIn}%0A` +
      `📅 Check-out: ${formData.checkOut}%0A` +
      `👥 Adults: ${formData.adults}%0A` +
      `👶 Children: ${formData.children || 'None'}%0A` +
      `🛏️ Rooms: ${formData.rooms}%0A` +
      `🚗 Car Service: ${formData.carNeeded}%0A` +
      `💬 Query: ${formData.query}`;
    
    window.open(`https://wa.me/918274871204?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1511] via-[#14261F] to-[#0A0F0D] text-stone-100 font-sans selection:bg-emerald-500 selection:text-black overflow-x-hidden">
      
      {/* --- HERO / HEADER SECTION --- */}
      <header className="relative min-h-[90vh] flex flex-col justify-between p-6 lg:p-12 overflow-hidden">
        {/* Parallax Background Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Navigation / Logo Area */}
        <nav className="relative z-10 flex justify-between items-center bg-white/5 backdrop-blur-md border border-white/10 px-6 py-4 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all duration-300 hover:border-emerald-500/30">
          <div className="flex items-center gap-3">
            {/* Logo Placeholder from public folder */}
            <img 
              src="/logo.png" 
              alt="Bagpack Ready Logo" 
              className="h-12 w-auto object-contain fallback-glow rounded"
              onError={(e) => { e.target.style.display = 'none'; }} // Hides broken image if logo missing initially
            />
            <div>
              <span className="text-xs tracking-[0.3em] text-emerald-400 font-bold uppercase block">Managed By</span>
              <h1 className="text-lg font-black tracking-tight text-white">Bagpack Ready <span className="text-emerald-400">Travel</span></h1>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium tracking-wide">
            <a href="#about" className="hover:text-emerald-400 transition-colors">The Escape</a>
            <a href="#pricing" className="hover:text-emerald-400 transition-colors">Tariff</a>
            <a href="#gallery" className="hover:text-emerald-400 transition-colors">Gallery</a>
          </div>
          <a 
            href="tel:+918274871204" 
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-stone-900 font-bold px-5 py-2.5 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Phone size={16} /> Call to Book
          </a>
        </nav>

        {/* Hero Central Text with 3D Depth Feel */}
        <div className="relative z-10 max-w-4xl my-auto pt-12 lg:pt-20">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm animate-pulse">
            <Compass size={14} /> Offbeat Kalimpong Paradise
          </div>
          <h2 className="text-5xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-6 drop-shadow-2xl">
            Neon Retreat <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-stone-100 bg-clip-text text-transparent">
              Kaffergaon
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-stone-400 max-w-xl font-light leading-relaxed">
            Every single deck opens up to the majestic <strong className="text-white font-medium">Kanchenjunga</strong> range. Wake up above the clouds, wrapped deep inside Himalayan silence.
          </p>
        </div>

        {/* Footer info inside Hero */}
        <div className="relative z-10 border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between gap-4 text-xs tracking-wider uppercase text-stone-500">
          <p>📍 Kaffergaon, Kalimpong, West Bengal</p>
          <p>🏔️ All Rooms Feature Panoramic Kanchenjunga Views</p>
        </div>
      </header>

      {/* --- QUICK PACKAGES / PRICING SECTION --- */}
      <section id="pricing" className="px-6 lg:px-12 py-20 relative z-10 bg-[#080F0D]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-xs uppercase tracking-[0.4em] text-emerald-500 font-bold mb-3">Transparent Tariff</h3>
            <p className="text-3xl lg:text-5xl font-extrabold tracking-tight">Food & Luxury Accommodation Included</p>
          </div>

          {/* 3D Isometric Styled Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Card 1 */}
            <div className="group relative bg-gradient-to-b from-stone-900 to-stone-950 border border-white/10 p-8 rounded-3xl transform transition-all duration-500 hover:-translate-y-3 hover:border-emerald-500/50 hover:shadow-[0_20px_50px_rgba(16,185,129,0.15)] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-500" />
              <div>
                <span className="text-xs uppercase font-semibold tracking-widest text-emerald-400 block mb-2">Standard Plan</span>
                <h4 className="text-2xl font-bold mb-4 text-white">Double Sharing</h4>
                <p className="text-stone-400 text-sm mb-6 leading-relaxed">Perfect for couples looking for peaceful privacy with continuous unobstructed vistas of the snowy ridges.</p>
              </div>
              <div>
                <div className="flex items-baseline gap-1 border-t border-white/5 pt-6">
                  <span className="text-4xl font-black text-white">₹1400</span>
                  <span className="text-stone-500 text-xs uppercase tracking-wider">/ Per day per head</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative bg-gradient-to-b from-stone-900 to-stone-950 border border-white/10 p-8 rounded-3xl transform transition-all duration-500 hover:-translate-y-3 hover:border-teal-500/50 hover:shadow-[0_20px_50px_rgba(20,184,166,0.15)] flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-all duration-500" />
              <div>
                <span className="text-xs uppercase font-semibold tracking-widest text-teal-400 block mb-2">Group / Family Plan</span>
                <h4 className="text-2xl font-bold mb-4 text-white">Triple / Quad Sharing</h4>
                <p className="text-stone-400 text-sm mb-6 leading-relaxed">Spacious mountain rooms curated for friend circles and families seeking raw nature retreats.</p>
              </div>
              <div>
                <div className="flex items-baseline gap-1 border-t border-white/5 pt-6">
                  <span className="text-4xl font-black text-white">₹1350</span>
                  <span className="text-stone-500 text-xs uppercase tracking-wider">/ Per day per head</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- PHOTO PLACEHOLDER GALLERY SECTION --- */}
     {/* --- PHOTO CAROUSEL GALLERY SECTION --- */}
  <section id="gallery" className="px-6 lg:px-12 py-12 bg-black/40">
    <div className="max-w-7xl mx-auto border border-white/5 bg-stone-950/60 p-8 rounded-3xl backdrop-blur-md">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h3 className="text-xl font-black text-white mb-1">Explore Neon Retreat</h3>
          <p className="text-sm text-stone-400">Swipe or click the arrows to tour our premium rooms and majestic outdoor trails.</p>
        </div>
        <span className="text-xs bg-white/5 text-stone-300 font-mono px-3 py-1.5 rounded-md border border-white/10">
          Drop your files into the /public folder
        </span>
      </div>

      {/* Slider Core Container */}
      <div className="relative group/slider">
        
        {/* Scrollable Track */}
        <div 
          id="custom-slider-track"
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Slide 1: Room Look */}
          <div className="min-w-full md:min-w-[calc(50%-12px)] snap-start relative group aspect-[16/10] rounded-2xl overflow-hidden bg-stone-900 border border-white/10 shadow-lg">
            <img 
              src="/room1.jpg" 
              alt="Luxury Room" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" 
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-6 pointer-events-none">
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-1">Indoor Luxury</span>
              <h4 className="text-lg font-bold text-white">Kanchenjunga View Suite</h4>
            </div>
          </div>

          {/* Slide 2: Outdoor Pine Trails */}
          <div className="min-w-full md:min-w-[calc(50%-12px)] snap-start relative group aspect-[16/10] rounded-2xl overflow-hidden bg-stone-900 border border-white/10 shadow-lg">
            <img 
              src="/outdoor1.jpg" 
              alt="Outdoor View" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-6 pointer-events-none">
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-1">Surroundings</span>
              <h4 className="text-lg font-bold text-white">Untouched Pine Forest Mist Trails</h4>
            </div>
          </div>

          {/* Slide 3: Balcony View Look */}
          <div className="min-w-full md:min-w-[calc(50%-12px)] snap-start relative group aspect-[16/10] rounded-2xl overflow-hidden bg-stone-900 border border-white/10 shadow-lg">
            <img 
              src="/outdoor2.jpg" 
              alt="Balcony Cloud View" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-6 pointer-events-none">
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-1">Deck View</span>
              <h4 className="text-lg font-bold text-white">Sunrise Over Mountain Ranges</h4>
            </div>
          </div>

          {/* Slide 4: Another Room View */}
          <div className="min-w-full md:min-w-[calc(50%-12px)] snap-start relative group aspect-[16/10] rounded-2xl overflow-hidden bg-stone-900 border border-white/10 shadow-lg">
            <img 
              src="/room2.jpg" 
              alt="Premium Bathroom or Lounge" 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-6 pointer-events-none">
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase mb-1">Homestay Lounge</span>
              <h4 className="text-lg font-bold text-white">Cozy Wooden Sharing Setup</h4>
            </div>
          </div>

        </div>

        {/* Navigation Arrow Left */}
        <button 
          onClick={() => {
            const track = document.getElementById('custom-slider-track');
            track.scrollLeft -= track.offsetWidth / 2;
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-stone-950/80 hover:bg-emerald-500 hover:text-stone-950 text-white p-3 rounded-full border border-white/10 transition-all duration-300 md:opacity-0 group-hover/slider:opacity-100 shadow-2xl focus:outline-none"
        >
          ←
        </button>

        {/* Navigation Arrow Right */}
        <button 
          onClick={() => {
            const track = document.getElementById('custom-slider-track');
            track.scrollLeft += track.offsetWidth / 2;
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-stone-950/80 hover:bg-emerald-500 hover:text-stone-950 text-white p-3 rounded-full border border-white/10 transition-all duration-300 md:opacity-0 group-hover/slider:opacity-100 shadow-2xl focus:outline-none"
        >
          →
        </button>

      </div>
    </div>
  </section>

      {/* --- DUAL ACTION BOOKING & INQUIRY BLOCK --- */}
      <section className="px-6 lg:px-12 py-20 max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Agency Details & Instant Call */}
        <div className="lg:col-span-5 space-y-8 sticky top-12">
          <div>
            <h3 className="text-xs uppercase tracking-[0.4em] text-emerald-400 font-bold mb-3">Booking Desk</h3>
            <h2 className="text-3xl lg:text-5xl font-black tracking-tight text-white mb-6">Let's Finalize Your Escape Plan</h2>
            <p className="text-stone-400 leading-relaxed font-light">
              Submit your specific details using our structured calendar check framework to automate validation. Alternatively, call our active hotlines directly for immediate pricing custom-tailored to group volumes.
            </p>
          </div>

          {/* Contact Numbers Component with Motion hover */}
          <div className="space-y-3">
            <a href="tel:+918274871204" className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl group hover:border-emerald-500/50 transition-all duration-300 transform hover:translate-x-1">
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl group-hover:bg-emerald-500 group-hover:text-stone-950 transition-all duration-300">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs text-stone-400 uppercase tracking-wider font-semibold">Primary Helpline</p>
                <p className="text-xl font-bold text-white font-mono">+91 82748 71204</p>
              </div>
            </a>

            <a href="tel:+918981552367" className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl group hover:border-teal-500/50 transition-all duration-300 transform hover:translate-x-1">
              <div className="p-3 bg-teal-500/10 text-teal-400 rounded-xl group-hover:bg-teal-500 group-hover:text-stone-950 transition-all duration-300">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs text-stone-400 uppercase tracking-wider font-semibold">Secondary Line</p>
                <p className="text-xl font-bold text-white font-mono">+91 89815 52367</p>
              </div>
            </a>
          </div>

          {/* Agency Signature */}
          <div className="p-6 bg-emerald-950/20 border border-emerald-500/10 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="text-emerald-400 shrink-0 mt-0.5" size={18} />
            <div className="text-xs text-stone-400 leading-relaxed">
              <span className="text-white font-semibold uppercase tracking-wider block mb-1">Verified Operator</span>
              Organized and authorized exclusively by <strong className="text-stone-200">Bagpack Ready Travel & Tourism</strong>, Pailan, Kolkata.
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Booking Engine Form */}
        <div className="lg:col-span-7 bg-gradient-to-b from-stone-900 to-stone-950 border border-white/10 p-8 rounded-3xl shadow-2xl relative">
          <form onSubmit={handleBookingSubmit} className="space-y-6">
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium flex items-center gap-1.5"><Calendar size={12} className="text-emerald-400" /> Check In Date</label>
                <input required type="date" name="checkIn" value={formData.checkIn} onChange={handleInputChange} className="w-full bg-stone-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium flex items-center gap-1.5"><Calendar size={12} className="text-emerald-400" /> Check Out Date</label>
                <input required type="date" name="checkOut" value={formData.checkOut} onChange={handleInputChange} className="w-full bg-stone-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium flex items-center gap-1.5"><Users size={12} className="text-emerald-400" /> Number of Adults</label>
                <input required type="number" min="1" name="adults" value={formData.adults} onChange={handleInputChange} className="w-full bg-stone-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white" placeholder="2" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium">Children Details & Age</label>
                <input type="text" name="children" value={formData.children} onChange={handleInputChange} className="w-full bg-stone-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white" placeholder="e.g., 1 child (5 yrs)" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium flex items-center gap-1.5"><Home size={12} className="text-emerald-400" /> Minimum Room Requirement</label>
                <input required type="number" min="1" name="rooms" value={formData.rooms} onChange={handleInputChange} className="w-full bg-stone-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white" placeholder="1" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium flex items-center gap-1.5"><Car size={12} className="text-emerald-400" /> Car Service Needed?</label>
                <select name="carNeeded" value={formData.carNeeded} onChange={handleInputChange} className="w-full bg-stone-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white appearance-none">
                  <option value="No">No, I'll arrange my own transport</option>
                  <option value="Yes - Pick & Drop Only">Yes - Pick & Drop Only</option>
                  <option value="Yes - Full Sightseeing Plan">Yes - Full Sightseeing Package</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-400 mb-2 font-medium flex items-center gap-1.5"><Layers size={12} className="text-emerald-400" /> Specific Queries / Mentions</label>
              <textarea name="query" rows="3" value={formData.query} onChange={handleInputChange} className="w-full bg-stone-900 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white resize-none" placeholder="Food preferences, drivers info, customized view expectations etc..."></textarea>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-stone-950 font-extrabold tracking-wider uppercase py-4 rounded-xl shadow-[0_8px_30px_rgb(16,185,129,0.3)] hover:shadow-[0_8px_40px_rgb(16,185,129,0.5)] transform hover:-translate-y-0.5 transition-all duration-300">
              Generate Secure Booking Message
            </button>
          </form>
        </div>
      </section>

      {/* --- STRUCTURAL FOOTER --- */}
      <footer className="border-t border-white/5 bg-black/60 px-6 lg:px-12 py-12 text-stone-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8 items-start">
          <div>
            <p className="text-sm font-bold text-stone-300 mb-2 flex items-center gap-1"><MapPin size={14} className="text-emerald-400" /> Registered HQ Address</p>
            <p className="font-mono">Bagpack Ready Travel & Tourism</p>
            <p>C7PR+4RJ, Nepalgunge Rd, Sarmaster Chowk,</p>
            <p>Pailan, Kolkata, West Bengal 700104, India</p>
          </div>
          <div className="md:text-right">
            <p>© 2026 Bagpack Ready Travel & Tourism. All rights reserved.</p>
            <p className="mt-1">Neon Retreat Kaffergaon Homestay Operational Desk Portal.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}