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
    <div className="min-h-screen bg-black text-white">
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
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6">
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

      <section className="py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
            About <span className="text-white/30">&</span> Amenities
          </h2>
          <p className="text-white/50 text-xl max-w-2xl mx-auto leading-relaxed">
            An unparalleled blend of modern luxury and timeless elegance. Every detail crafted for an extraordinary stay.
          </p>
        </div>
      </section>

      <section className="px-4 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-2 auto-rows-[250px]">
            {gallery.map((item) => (
              <div
                key={item.title}
                className={`relative overflow-hidden group cursor-pointer ${item.span}`}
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

      <section className="py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-16 text-center">Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {features.map((f) => (
              <div key={f.title} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 border border-white/10 rounded-full flex items-center justify-center group-hover:border-white/40 group-hover:bg-white/5 transition-all">
                  <f.icon className="w-7 h-7 text-white/40 group-hover:text-white transition" />
                </div>
                <h3 className="text-sm font-medium mb-1">{f.title}</h3>
                <p className="text-xs text-white/40">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-40 px-8">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&h=600&fit=crop&q=80" alt="Hotel night" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-12">Recognized Excellence</h2>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {awards.map((a) => (
              <div key={a.name} className="flex items-center gap-3">
                <Award className="w-5 h-5 text-amber-400" />
                <span className="text-sm">{a.name}</span>
                <span className="text-xs text-white/40">{a.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&h=500&fit=crop" alt="Accessible" className="w-full h-[400px] object-cover" />
          </div>
          <div>
            <Accessibility className="w-10 h-10 text-white/20 mb-6" />
            <h2 className="text-3xl font-bold mb-6">Accessible for All</h2>
            <p className="text-white/50 leading-relaxed">
              Fully ADA-compliant with accessible rooms, common areas, and trained staff.
              Every guest deserves an extraordinary experience.
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 px-8 bg-white/5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Questions</h2>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-white/10">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-6 text-left">
                <span className="text-lg">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-white/40 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && <p className="pb-6 text-white/50 text-sm leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#1a1a1a] py-16 px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="block text-[9px] tracking-[0.25em] text-white/40 uppercase">Hotel</span>
            <span className="text-xl tracking-wide text-white/70" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[11px] text-white/30 tracking-wider uppercase mb-10">
            {["Rooms", "Specials", "Gallery", "Dining", "Events", "Contact"].map((l) => (
              <a key={l} href="#" className="hover:text-white transition">{l}</a>
            ))}
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-[#C4A86C]/30 to-transparent mb-8" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/20">
            <span>123-456-7890 &middot; info@hotelescape.com</span>
            <p>&copy; 2025 Hotel Escape. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
