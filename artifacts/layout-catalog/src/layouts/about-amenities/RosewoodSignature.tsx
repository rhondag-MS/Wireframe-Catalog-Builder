import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowUpRight } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=600&fit=crop&q=80",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=600&fit=crop&q=80",
];

const amenityCards = [
  { icon: Wifi, title: "High-Speed WiFi", description: "Complimentary fiber internet in all rooms and common areas.", color: "bg-blue-50 text-blue-600", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop", category: "Stay" },
  { icon: Car, title: "Valet Parking", description: "Full-service valet with electric charging stations.", color: "bg-emerald-50 text-emerald-600", image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop", category: "Stay" },
  { icon: Dumbbell, title: "Fitness Center", description: "State-of-the-art equipment, open 24/7.", color: "bg-orange-50 text-orange-600", image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=300&fit=crop&q=80", category: "Wellness" },
  { icon: UtensilsCrossed, title: "Fine Dining", description: "Cedar Restaurant — local and international cuisine.", color: "bg-rose-50 text-rose-600", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop&q=80", category: "Dining" },
  { icon: Waves, title: "Pool & Spa", description: "Heated outdoor pool, full-service spa treatments.", color: "bg-cyan-50 text-cyan-600", image: "https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=400&h=300&fit=crop&q=80", category: "Wellness" },
  { icon: Accessibility, title: "Accessible Rooms", description: "ADA-compliant with roll-in showers and assistive devices.", color: "bg-purple-50 text-purple-600", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop", category: "Stay" },
];

const moreAmenities = ["24-hour room service", "Business center", "Concierge services", "Laundry & dry cleaning", "Airport shuttle", "Pet-friendly rooms", "Smart TV", "In-room coffee", "Premium bedding", "Rooftop lounge", "Event spaces", "Gift shop"];

const awards = [
  { name: "TripAdvisor Travelers' Choice", year: "2025" },
  { name: "AAA Four Diamond Award", year: "2024" },
  { name: "Forbes Travel Guide", year: "2024" },
  { name: "Condé Nast Top Hotels", year: "2023" },
  { name: "World Luxury Hotel Award", year: "2023" },
];

const faqs = [
  { question: "What amenities are included with my room?", answer: "WiFi, premium bedding, coffee maker, smart TV, and fitness/pool access." },
  { question: "Is the hotel pet-friendly?", answer: "Yes! Designated pet-friendly rooms available at $50/night." },
  { question: "What accessibility features are offered?", answer: "Fully ADA-compliant rooms, accessible common areas, trained staff." },
  { question: "What are check-in and check-out times?", answer: "Check-in 3:00 PM, check-out 11:00 AM. Flexible options available." },
];

export default function RosewoodSignature() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#1B2A4A] text-white sticky top-12 z-50">
        <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between text-[11px]">
          <span className="tracking-wider">RESERVATIONS: 888-664-1234</span>
          <div className="hidden md:flex items-center gap-4 tracking-wider">
            <span>ARRIVAL</span>
            <span className="text-white/40">|</span>
            <span>DEPARTURE</span>
            <span className="text-white/40">|</span>
            <span>ROOMS</span>
            <span className="text-white/40">|</span>
            <span>GUESTS</span>
            <span className="text-white/40">|</span>
            <span className="text-white/50">I HAVE A PROMO CODE</span>
          </div>
          <button className="bg-white text-[#1B2A4A] px-4 py-1 text-[10px] font-bold tracking-wider uppercase">Check Availability</button>
        </div>
      </div>
      <header className="bg-white border-b border-gray-100 sticky top-[calc(3rem+2.5rem)] z-50">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div>
            <span className="text-lg tracking-[0.15em] text-[#1B2A4A]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
            <span className="block text-[8px] tracking-[0.35em] text-gray-400 -mt-1 uppercase">Hotel</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-[12px] text-gray-500 tracking-wider uppercase">
            {["Rooms", "Offers", "Gallery", "Dining", "Go Local", "Groups", "Our Hotel"].map((item) => (
              <a key={item} href="#" className="hover:text-gray-900 transition">{item}</a>
            ))}
          </nav>
          <div />
        </div>
      </header>

      <section className="px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 gap-3 h-[50vh]">
            <div className="col-span-2 row-span-2 relative overflow-hidden rounded-xl group">
              <img src={heroImages[0]} alt="Hotel" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Welcome</p>
                <h1 className="text-3xl font-bold text-white">About & Amenities</h1>
              </div>
            </div>
            {heroImages.slice(1).map((img, i) => (
              <div key={i} className="relative overflow-hidden rounded-xl group">
                <img src={img} alt="Hotel feature" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Features & Amenities</h2>
              <p className="text-sm text-gray-500 mt-1">Everything you need for an exceptional stay</p>
            </div>
            <div className="flex gap-2">
              {["All", "Stay", "Wellness", "Dining"].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-full transition ${activeFilter === f ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {amenityCards.filter((card) => activeFilter === "All" || card.category === activeFilter).map((card) => (
              <div key={card.title} className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-40 overflow-hidden">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className={`absolute top-3 left-3 w-9 h-9 rounded-lg flex items-center justify-center ${card.color.split(" ")[0]}`}>
                    <card.icon className={`w-4 h-4 ${card.color.split(" ")[1]}`} />
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{card.title}</h3>
                    <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition" />
                  </div>
                  <p className="text-sm text-gray-500">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-6">All Amenities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {moreAmenities.map((item) => (
              <div key={item} className="bg-white rounded-lg px-4 py-3 text-sm text-gray-700 border border-gray-100 text-center hover:border-gray-300 transition cursor-default">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Awards & Recognition</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {awards.map((a) => (
              <div key={a.name} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 text-center border border-amber-100">
                <Award className="w-6 h-6 text-amber-600 mx-auto mb-3" />
                <p className="text-sm font-medium text-gray-900">{a.name}</p>
                <p className="text-xs text-gray-500 mt-1">{a.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-8">
          <div className="rounded-xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop" alt="Accessible" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
                  <Accessibility className="w-4 h-4 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Accessibility</h2>
              </div>
              <p className="text-gray-500 leading-relaxed mb-4">
                Fully ADA-compliant with accessible rooms, roll-in showers, visual alarms, ramp access,
                and trained staff. Every guest deserves a comfortable stay.
              </p>
              <button className="text-sm font-medium text-gray-900 flex items-center gap-1 hover:underline">
                Learn more <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked</h2>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left">
                <span className="font-medium text-gray-900">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && <p className="pb-5 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-[#1B2A4A] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-sm tracking-[0.15em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
            <span className="block text-[8px] tracking-[0.35em] text-white/50 -mt-1">Hotel</span>
          </div>
          <div className="flex gap-6 text-[11px] text-white/40 tracking-wider uppercase">
            {["Rooms", "Offers", "Gallery", "Dining", "Go Local", "Groups", "Our Hotel"].map((l) => (
              <a key={l} href="#" className="hover:text-white transition">{l}</a>
            ))}
          </div>
          <p className="text-xs text-white/30">&copy; 2025 Madeup Hotel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
