import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ArrowDown, Menu, Users, CreditCard, Calendar, Headphones } from "lucide-react";

const departments = [
  { icon: Phone, name: "Front Desk", phone: "123-456-7890", hours: "24 hours" },
  { icon: CreditCard, name: "Reservations", phone: "888-664-2549", hours: "7:00 AM – 10:00 PM" },
  { icon: Calendar, name: "Events & Weddings", phone: "123-456-7891", hours: "9:00 AM – 6:00 PM" },
  { icon: Users, name: "Group Sales", phone: "123-456-7892", hours: "9:00 AM – 5:00 PM" },
  { icon: Headphones, name: "Guest Services", phone: "123-456-7893", hours: "6:00 AM – 11:00 PM" },
];

const transportation = [
  { mode: "From Airport (JFK)", detail: "45 minutes via taxi or car service. Take the Van Wyck Expressway to the Lincoln Tunnel." },
  { mode: "From Airport (LGA)", detail: "30 minutes via taxi. Take the Grand Central Parkway to I-278 W." },
  { mode: "From Penn Station", detail: "10-minute walk or 5-minute taxi. Head west on 40th Street." },
  { mode: "Parking", detail: "Valet parking available. Self-parking at the adjacent garage. $55/day." },
];

export default function MahoganySignature() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  return (
    <div className="min-h-screen bg-[#FAF5ED]">
      <header className="fixed top-12 left-0 right-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Menu className="w-5 h-5 text-gray-700 cursor-pointer" />
            {["ROOMS", "SPECIALS", "GALLERY"].map((item) => (
              <a key={item} href="#" className="text-[13px] text-gray-700 tracking-wider hover:text-gray-900 transition">{item}</a>
            ))}
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <span className="block text-[9px] tracking-[0.25em] text-gray-500 uppercase">Hotel</span>
            <span className="text-2xl tracking-wide text-gray-800" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5 text-gray-600">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">123-456-7890</span>
            </div>
            <button className="bg-[#2D3B2D] text-white px-5 py-2 text-[12px] font-semibold tracking-wider uppercase hover:bg-[#243024] transition">
              Book Now
            </button>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-[#C4A86C] to-transparent" />
      </header>

      <section className="h-[70vh] relative flex items-end">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&h=900&fit=crop&q=80" alt="Hotel at night" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 pb-20 w-full">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6 text-white">
            Contact<br />
            <span className="text-white/40">& Location</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md mb-8">We'd love to hear from you. Reach out anytime.</p>
          <div className="flex items-center gap-2 text-white/40 animate-bounce">
            <ArrowDown className="w-5 h-5" />
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Get in Touch
          </h2>
          <p className="text-[#5A6B5A] text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you're planning your next stay or have a question about our services,
            our team is here to provide you with an extraordinary level of care.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 bg-[#2D3B2D]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="text-center p-8 border border-[#C4A86C]/30">
            <MapPin className="w-8 h-8 text-[#C4A86C] mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Visit Us</h3>
            <p className="text-white/60 text-sm">310 W. 40th Street<br />New York, NY 10018</p>
          </div>
          <div className="text-center p-8 border border-[#C4A86C]/30">
            <Phone className="w-8 h-8 text-[#C4A86C] mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Call Us</h3>
            <p className="text-white/60 text-sm">Direct: 646-609-5122<br />Toll Free: 888-664-2549</p>
          </div>
          <div className="text-center p-8 border border-[#C4A86C]/30">
            <Mail className="w-8 h-8 text-[#C4A86C] mx-auto mb-4" />
            <h3 className="text-white font-bold text-lg mb-2">Email Us</h3>
            <p className="text-white/60 text-sm">info@escapehotel.com<br />reservations@escapehotel.com</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          <div className="border border-[#2D3B2D]/10 h-[450px] flex items-center justify-center bg-white">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-[#2D3B2D]/30 mx-auto mb-4" />
              <p className="text-[#2D3B2D] font-bold">Interactive Map</p>
              <p className="text-[#5A6B5A] text-xs mt-1">310 W. 40th Street, New York, NY 10018</p>
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-8 text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Getting Here</h3>
            {transportation.map((t) => (
              <div key={t.mode} className="mb-6 pb-6 border-b border-[#2D3B2D]/10 last:border-0">
                <h4 className="text-sm font-bold text-[#2D3B2D] uppercase tracking-wider mb-2">{t.mode}</h4>
                <p className="text-[#5A6B5A] text-sm leading-relaxed">{t.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Department Directory</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {departments.map((d) => (
              <div key={d.name} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 border border-[#2D3B2D]/20 rounded-full flex items-center justify-center group-hover:border-[#2D3B2D]/50 group-hover:bg-[#2D3B2D]/5 transition-all">
                  <d.icon className="w-7 h-7 text-[#2D3B2D]/50 group-hover:text-[#2D3B2D] transition" />
                </div>
                <h3 className="text-sm font-medium mb-1 text-[#2D3B2D]">{d.name}</h3>
                <p className="text-xs text-[#5A6B5A] mb-1">{d.phone}</p>
                <p className="text-xs text-[#5A6B5A]">{d.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 px-8">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=600&fit=crop&q=80" alt="Hotel" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#2D3B2D]/85" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white text-center" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Send Us a Message</h2>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-transparent border-b border-white/30 text-white text-sm py-3 px-1 placeholder:text-white/30 outline-none focus:border-[#C4A86C] transition"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-transparent border-b border-white/30 text-white text-sm py-3 px-1 placeholder:text-white/30 outline-none focus:border-[#C4A86C] transition"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-transparent border-b border-white/30 text-white text-sm py-3 px-1 placeholder:text-white/30 outline-none focus:border-[#C4A86C] transition"
              />
              <input
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="bg-transparent border-b border-white/30 text-white text-sm py-3 px-1 placeholder:text-white/30 outline-none focus:border-[#C4A86C] transition"
              />
            </div>
            <textarea
              placeholder="Your Message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-transparent border-b border-white/30 text-white text-sm py-3 px-1 placeholder:text-white/30 outline-none focus:border-[#C4A86C] transition resize-none"
            />
            <div className="text-center">
              <button className="inline-flex items-center gap-2 border border-white/60 text-white px-8 py-3 text-[12px] tracking-[0.15em] uppercase hover:bg-white/10 transition">
                <Send className="w-3.5 h-3.5" /> Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="py-12 px-8 bg-[#FAF5ED]">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold mb-8 text-center text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hours of Operation</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Front Desk & Concierge", hours: "24 Hours, 7 Days a Week" },
              { title: "Restaurant & Bar", hours: "Breakfast: 6:30 – 10:30 AM\nLunch: 11:30 AM – 2:00 PM\nDinner: 5:30 – 10:00 PM\nBar: 4:00 PM – 12:00 AM" },
              { title: "Spa & Fitness", hours: "Spa: 9:00 AM – 8:00 PM\nFitness Center: 24 Hours\nPool: 6:00 AM – 10:00 PM" },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 border border-[#2D3B2D]/10 bg-white">
                <Clock className="w-5 h-5 text-[#C4A86C] mx-auto mb-3" />
                <h4 className="text-sm font-bold text-[#2D3B2D] uppercase tracking-wider mb-3">{item.title}</h4>
                <p className="text-xs text-[#5A6B5A] leading-relaxed whitespace-pre-line">{item.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#2D3B2D] py-12 px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-10">
          <div className="md:w-1/3">
            <p className="text-white/90 text-xl italic leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Be The First To Know About Our Special Offers
            </p>
          </div>
          <div className="md:w-2/3">
            <div className="flex gap-3 mb-4">
              <input type="text" placeholder="Name" className="flex-1 bg-transparent border-b border-white/30 text-white/80 text-sm py-2 px-1 placeholder:text-white/30 outline-none focus:border-white/60" />
              <input type="email" placeholder="Email Address" className="flex-1 bg-transparent border-b border-white/30 text-white/80 text-sm py-2 px-1 placeholder:text-white/30 outline-none focus:border-white/60" />
              <button className="border border-white/60 text-white text-[11px] tracking-wider uppercase px-6 py-2 hover:bg-white/10 transition">Subscribe</button>
            </div>
            <div className="flex flex-col gap-2 text-[11px] text-white/50">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-3.5 h-3.5 accent-white/50" />
                I Have Read And Agree To The Privacy Policy
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-3.5 h-3.5 accent-white/50" />
                Yes, I Would Like To Receive Emails With Exclusive Specials And Offers.
              </label>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#2D3B2D] pt-12 pb-6 px-8 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[1fr_1.2fr_1.2fr_0.8fr] gap-10 mb-12">
            <div>
              <span className="block text-[9px] tracking-[0.25em] text-white/50 uppercase">Hotel</span>
              <span className="text-3xl text-white/90" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Contacts</h4>
              <p className="text-sm text-white/50 leading-relaxed">
                310 W. 40th Street, New York, NY, 10018<br /><br />
                Direct: 646-609-5122<br />
                Toll Free: 888-664-2549<br />
                Info@EscapeHotel.Com
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Quick Links</h4>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-white/50">
                <a href="#" className="hover:text-white transition">Rooms</a>
                <a href="#" className="hover:text-white transition">Contact Us</a>
                <a href="#" className="hover:text-white transition">Specials</a>
                <a href="#" className="hover:text-white transition">Blog</a>
                <a href="#" className="hover:text-white transition">Dining</a>
                <a href="#" className="hover:text-white transition">FAQs</a>
              </div>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Social</h4>
              <div className="flex gap-4 text-white/50">
                <a href="#" className="hover:text-white transition text-sm">f</a>
                <a href="#" className="hover:text-white transition text-sm">X</a>
                <a href="#" className="hover:text-white transition text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </a>
                <a href="#" className="hover:text-white transition text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M8 12c0-2.5 1.5-4 4-4s4 1.5 4 4-1.5 4-4 4-4-1.5-4-4z" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
                </a>
              </div>
            </div>
          </div>
          <div className="h-px bg-white/10 mb-6" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-white/30">
            <p>&copy; 2025 Hotel Escape, All Rights Reserved. Digital Presence Powered By Milestone Inc.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">Accessibility</a>
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}