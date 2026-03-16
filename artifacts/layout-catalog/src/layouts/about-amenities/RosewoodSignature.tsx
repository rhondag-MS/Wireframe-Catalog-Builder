import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowUpRight, Phone, Facebook, Twitter, Instagram } from "lucide-react";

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

const navLinks = ["Our Hotel", "Your Stay", "Dining", "Weddings & Groups", "Gallery", "Explore", "Specials"];

export default function RosewoodSignature() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-200 sticky top-12 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg tracking-[0.15em] text-[#1B2A4A] font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
            <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase">Hotel</span>
          </div>
          <nav className="hidden lg:flex items-center gap-5 text-[11px] text-gray-600 tracking-wider uppercase font-medium">
            {navLinks.map((item) => (
              <a key={item} href="#" className="hover:text-gray-900 transition whitespace-nowrap">{item}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden md:flex items-center gap-1.5 text-[11px] text-[#8B6914] tracking-wider font-medium uppercase">
              <Phone className="w-3.5 h-3.5" />
              Call: 888-666-1234
            </span>
            <button className="border border-[#1B2A4A] text-[#1B2A4A] px-5 py-2 text-[10px] font-bold tracking-wider uppercase hover:bg-[#1B2A4A] hover:text-white transition">
              Check Availability
            </button>
          </div>
        </div>
      </header>

      <section className="px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 gap-3 h-[50vh]">
            <div className="col-span-2 row-span-2 relative overflow-hidden group">
              <img src={heroImages[0]} alt="Hotel" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Welcome</p>
                <h1 className="text-3xl font-bold text-white">About & Amenities</h1>
              </div>
            </div>
            {heroImages.slice(1).map((img, i) => (
              <div key={i} className="relative overflow-hidden group">
                <img src={img} alt="Hotel feature" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Timeless Escape in the Heart of the City
          </h2>
          <p className="text-gray-500 leading-relaxed text-[15px]">
            Nestled in a landmark building, MADEUP Hotel blends old-world elegance with modern luxury.
            From the moment you step into our grand lobby, you'll discover a sanctuary designed for discerning
            travelers who appreciate refined comfort, impeccable service, and unforgettable experiences.
            Whether you're here for business or leisure, every detail has been curated to make your stay extraordinary.
          </p>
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
              <div key={card.title} className="group bg-white border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-40 overflow-hidden">
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className={`absolute top-3 left-3 w-9 h-9 flex items-center justify-center ${card.color.split(" ")[0]}`}>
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

      <section className="px-6 py-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-4">All Amenities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {moreAmenities.map((item) => (
              <div key={item} className="bg-white px-4 py-3 text-sm text-gray-700 border border-gray-100 text-center hover:border-gray-300 transition cursor-default">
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
              <div key={a.name} className="bg-gradient-to-br from-amber-50 to-orange-50 p-5 text-center border border-amber-100">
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
          <div className="overflow-hidden">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop" alt="Accessible" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-purple-50 flex items-center justify-center">
                  <Accessibility className="w-4 h-4 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Accessibility</h2>
              </div>
              <p className="text-gray-500 leading-relaxed mb-6">
                Fully ADA-compliant with accessible rooms, roll-in showers, visual alarms, ramp access,
                and trained staff. Every guest deserves a comfortable stay.
              </p>
              <a
                href="#"
                className="inline-block bg-[#6B21A8] text-white px-6 py-3 text-sm font-semibold tracking-wider uppercase hover:bg-[#581C87] transition"
              >
                View All ADA Rooms
              </a>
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

      <footer className="relative bg-[#2D3038] text-white">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <div className="mb-6">
                  <span className="text-xl tracking-[0.15em] font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
                  <span className="block text-[9px] tracking-[0.35em] text-white/50 uppercase">Hotel</span>
                </div>
                <div className="text-sm text-white/70 space-y-1 mb-6">
                  <p>310 W. 40th Street, New York, NY 10018</p>
                  <p>Direct: 646-609-5122</p>
                  <p>Toll free: 888-664-2549</p>
                  <p>info@madeuphotel.com</p>
                </div>
                <div className="flex items-center gap-4 text-white/50">
                  <a href="#" className="hover:text-white transition"><Facebook className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-white transition"><Twitter className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-white transition"><Instagram className="w-4 h-4" /></a>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Ready To Make Your Escape?
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/60 transition"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/60 transition"
                  />
                </div>
                <div className="space-y-2 mb-6">
                  <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-white" />
                    I have read and agree to the <a href="#" className="underline hover:text-white">Privacy Policy</a>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-white" />
                    Yes, I would like to receive emails with exclusive specials and offers
                  </label>
                </div>
                <button className="border border-white text-white px-6 py-2.5 text-xs font-bold tracking-wider uppercase hover:bg-white hover:text-[#2D3038] transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-6">
                <nav className="flex items-center gap-5 text-[10px] text-white/40 tracking-wider uppercase font-medium">
                  {["Contact", "Press Room", "Fact Sheet", "Partners"].map((link) => (
                    <a key={link} href="#" className="hover:text-white transition">{link}</a>
                  ))}
                </nav>
              </div>
              <div className="flex items-center gap-6">
                <p className="text-[10px] text-white/30">&copy; 2025 Madeup Hotel, All Rights Reserved.</p>
                <nav className="flex items-center gap-4 text-[10px] text-white/40">
                  {["Accessibility", "Privacy Policy", "Sitemap"].map((link) => (
                    <a key={link} href="#" className="hover:text-white transition">{link}</a>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
