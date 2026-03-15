import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowDown, Menu, Phone } from "lucide-react";

const features = [
  { icon: Wifi, title: "WiFi", description: "High-speed internet throughout" },
  { icon: Car, title: "Valet", description: "Full valet parking service" },
  { icon: Dumbbell, title: "Fitness", description: "24/7 state-of-the-art gym" },
  { icon: UtensilsCrossed, title: "Dining", description: "Award-winning cuisine" },
  { icon: Waves, title: "Pool & Spa", description: "Heated pool and spa" },
  { icon: Accessibility, title: "Accessible", description: "ADA-compliant facilities" },
];

const gallery = [
  { image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=1000&fit=crop&q=80", title: "Luxurious Suites", span: "row-span-2" },
  { image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=500&fit=crop", title: "Rooftop Lounge", span: "" },
  { image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=500&fit=crop&q=80", title: "Wellness Center", span: "" },
  { image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=1000&fit=crop", title: "Accessible Rooms", span: "row-span-2" },
  { image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop", title: "Hotel Exterior", span: "" },
  { image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=80", title: "Evening Views", span: "" },
  { image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop&q=80", title: "Fine Dining", span: "" },
];

const awards = [
  { name: "TripAdvisor Travelers' Choice", year: "2025" },
  { name: "AAA Four Diamond", year: "2024" },
  { name: "Forbes Travel Guide", year: "2024" },
  { name: "Condé Nast Top Hotels", year: "2023" },
  { name: "World Luxury Hotel Award", year: "2023" },
];

const faqs = [
  { question: "What amenities are included?", answer: "WiFi, premium bedding, coffee maker, smart TV, fitness center, and pool access." },
  { question: "Is the hotel pet-friendly?", answer: "Yes, pets welcome in designated rooms. $50/night fee applies." },
  { question: "What are check-in/check-out times?", answer: "Check-in 3:00 PM, check-out 11:00 AM." },
];

export default function MahoganySignature() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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

      <section className="h-screen relative flex items-end">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop&q=80" alt="Hotel" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 pb-20 w-full">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6 text-white">
            Feel the<br />
            <span className="text-white/40">Extraordinary</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md mb-8">Where every moment is designed to immerse you in luxury.</p>
          <div className="flex items-center gap-2 text-white/40 animate-bounce">
            <ArrowDown className="w-5 h-5" />
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            About & Amenities
          </h2>
          <p className="text-[#5A6B5A] text-lg max-w-2xl mx-auto leading-relaxed">
            An unparalleled blend of modern luxury and timeless elegance. Every detail crafted for an extraordinary stay.
          </p>
        </div>
      </section>

      <section className="px-4 pb-8 bg-[#2D3B2D] py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-3 auto-rows-[250px]">
            {gallery.map((item) => (
              <div
                key={item.title}
                className={`relative overflow-hidden group cursor-pointer border border-[#C4A86C]/30 ${item.span}`}
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white text-lg font-bold">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {features.map((f) => (
              <div key={f.title} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 border border-[#2D3B2D]/20 rounded-full flex items-center justify-center group-hover:border-[#2D3B2D]/50 group-hover:bg-[#2D3B2D]/5 transition-all">
                  <f.icon className="w-7 h-7 text-[#2D3B2D]/50 group-hover:text-[#2D3B2D] transition" />
                </div>
                <h3 className="text-sm font-medium mb-1 text-[#2D3B2D]">{f.title}</h3>
                <p className="text-xs text-[#5A6B5A]">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 px-8">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&h=600&fit=crop&q=80" alt="Hotel night" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#2D3B2D]/80" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Recognized Excellence</h2>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {awards.map((a) => (
              <div key={a.name} className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#C4A86C]" />
                <span className="text-sm text-white">{a.name}</span>
                <span className="text-xs text-white/40">{a.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#2D3B2D]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="border border-[#C4A86C]/30 p-2">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&h=500&fit=crop" alt="Accessible" className="w-full h-[380px] object-cover" />
          </div>
          <div>
            <Accessibility className="w-10 h-10 text-white/30 mb-4" />
            <h2 className="text-3xl font-bold mb-4 text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Accessible for All</h2>
            <p className="text-white/60 leading-relaxed mb-6">
              Fully ADA-compliant with accessible rooms, common areas, and trained staff.
              Every guest deserves an extraordinary experience.
            </p>
            <a href="#" className="inline-block border border-white/60 text-white px-6 py-3 text-[12px] tracking-[0.15em] uppercase hover:bg-white/10 transition">
              View Accessibility Features
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Questions</h2>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#2D3B2D]/15">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left">
                <span className="text-lg text-[#2D3B2D]">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-[#5A6B5A] transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && <p className="pb-5 text-[#5A6B5A] text-sm leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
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
