import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowRight, Quote, Phone } from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "A Place of Belonging",
    body: "Nestled in the heart of San Jose, Madeup Hotel was born from a simple belief: that travel should feel like coming home. Every corner, every detail, tells a story of warmth and intentional hospitality.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "02",
    title: "Rooms That Breathe",
    body: "Our suites aren't just spaces — they're sanctuaries. Premium bedding, natural light, and thoughtful furnishings create environments where you can truly exhale after a day of exploration.",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "03",
    title: "Nourish & Restore",
    body: "From the award-winning Cedar Restaurant to our full-service wellness center, we believe in nourishing every part of you. Local ingredients, expert therapists, holistic renewal.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop&q=80",
  },
];

const amenityGroups = [
  { category: "Stay", items: ["Complimentary WiFi", "Premium Bedding", "Smart TV", "In-Room Coffee", "Room Service"] },
  { category: "Play", items: ["Heated Pool", "Fitness Center", "Rooftop Lounge", "Spa & Wellness"] },
  { category: "Work", items: ["Business Center", "AV Equipment", "Meeting Rooms", "Event Managers"] },
  { category: "Care", items: ["Concierge", "Valet Parking", "Airport Shuttle", "Pet-Friendly", "Accessible Rooms"] },
];

const awards = [
  { name: "TripAdvisor Travelers' Choice", year: "2025" },
  { name: "AAA Four Diamond Award", year: "2024" },
  { name: "Forbes Travel Guide", year: "2024" },
  { name: "Condé Nast Top Hotels", year: "2023" },
];

const faqs = [
  { question: "What amenities are included with my room?", answer: "WiFi, premium bedding, coffee maker, smart TV, fitness center and pool access included." },
  { question: "Is the hotel pet-friendly?", answer: "Yes! Pets welcome in designated rooms with a $50/night fee." },
  { question: "What accessibility features are offered?", answer: "Fully ADA-compliant rooms, roll-in showers, visual alarms, and trained staff." },
  { question: "What are check-in and check-out times?", answer: "Check-in 3:00 PM, check-out 11:00 AM. Flexible options available." },
];

export default function AspenSignature() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <header className="bg-[#1B2A4A] sticky top-12 z-50">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="text-white">
            <span className="block text-[9px] tracking-[0.2em] text-white/60 uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
            <span className="text-2xl tracking-wide uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Esc<span className="text-lg">A</span>pe
            </span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            <nav className="flex items-center gap-7 text-[12px] text-white/80">
              {["Our Hotel", "Rooms", "Specials", "Meetings", "Weddings", "Explore Nearby", "Gallery"].map((item) => (
                <a key={item} href="#" className="hover:text-white transition">{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 text-white/80">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">888-666-1234</span>
            </div>
          </div>
        </div>
      </header>

      <section className="py-24 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-6">Welcome to</p>
          <h1 className="text-5xl md:text-7xl text-[#2C2418] mb-8 leading-[1.1]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Hotel That<br />Tells a Story
          </h1>
          <div className="flex items-center gap-4 justify-center mb-8">
            <div className="w-12 h-px bg-[#8B7355]" />
            <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase">Est. 1985</span>
            <div className="w-12 h-px bg-[#8B7355]" />
          </div>
          <p className="text-[#8B7355] text-lg max-w-xl mx-auto leading-relaxed italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            "Every stay writes a new chapter. Every guest becomes part of our story."
          </p>
        </div>
      </section>

      <section className="px-8">
        <div className="max-w-7xl mx-auto">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&h=600&fit=crop&q=80" alt="Hotel" className="w-full h-[50vh] object-cover" />
        </div>
      </section>

      {chapters.map((ch, i) => (
        <section key={ch.number} className="py-24 px-8">
          <div className="max-w-6xl mx-auto">
            <div className={`grid lg:grid-cols-2 gap-16 items-center`}>
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <img src={ch.image} alt={ch.title} className="w-full h-[450px] object-cover" />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-6xl font-bold text-[#E8E0D4]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{ch.number}</span>
                <h2 className="text-3xl text-[#2C2418] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{ch.title}</h2>
                <p className="text-[#8B7355] leading-relaxed text-lg mb-6">{ch.body}</p>
                <a href="#" className="inline-flex items-center gap-2 text-[#8B7355] text-sm tracking-wider uppercase hover:text-[#2C2418] transition">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <div className="h-32 bg-gradient-to-b from-[#FAF7F2] to-[#E8F0ED]" />

      <section className="py-24 px-8 bg-[#E8F0ED]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">What We Offer</p>
            <h2 className="text-3xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Amenities & Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {amenityGroups.map((group) => (
              <div key={group.category}>
                <h3 className="text-lg font-bold text-[#2C2418] mb-4 tracking-wider uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{group.category}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-[#5A6B5A] flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#8B7355] rounded-full" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-32 bg-gradient-to-b from-[#E8F0ED] to-[#FAF7F2]" />

      <section className="py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Quote className="w-10 h-10 text-[#E8E0D4] mx-auto mb-6" />
            <h2 className="text-3xl text-[#2C2418] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Recognized Excellence</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {awards.map((a) => (
              <div key={a.name} className="flex items-center gap-4 p-4 border border-[#E8E0D4]">
                <Award className="w-6 h-6 text-[#8B7355]" />
                <div>
                  <p className="text-sm font-medium text-[#2C2418]">{a.name}</p>
                  <p className="text-xs text-[#8B7355]">{a.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-32 bg-gradient-to-b from-[#FAF7F2] to-[#E8F0ED]" />

      <section className="py-24 px-8 bg-[#E8F0ED]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&h=500&fit=crop" alt="Accessible" className="w-full h-[350px] object-cover" />
          <div>
            <Accessibility className="w-8 h-8 text-[#8B7355] mb-4" />
            <h2 className="text-3xl text-[#2C2418] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Every Guest Matters</h2>
            <p className="text-[#5A6B5A] leading-relaxed">
              Accessibility isn't an afterthought — it's woven into our story. ADA-compliant rooms,
              trained staff, and thoughtful design ensure every guest feels welcomed and valued.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-[#8B7355] text-sm tracking-wider uppercase mt-6 hover:text-[#2C2418] transition">
              Learn More <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="h-32 bg-gradient-to-b from-[#E8F0ED] to-[#FAF7F2]" />

      <section className="py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl text-center text-[#2C2418] mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>View Traveler Insights</h2>
          <div className="flex justify-center mb-12">
            <ChevronDown className="w-5 h-5 text-[#8B7355]" />
          </div>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#E8E0D4]">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left">
                <span className="text-[#2C2418] text-lg" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-[#8B7355] transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && (
                <div className="pb-6">
                  <p className="text-[#5A6B5A] text-sm leading-relaxed mb-4">{faq.answer}</p>
                  <a href="#" className="inline-flex items-center gap-2 text-[#8B7355] text-sm tracking-wider uppercase hover:text-[#2C2418] transition">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="h-16 bg-gradient-to-b from-[#FAF7F2] to-[#E8F0ED]" />

      <section className="bg-[#E8F0ED] py-4 px-8 sticky bottom-0 z-40 border-t border-[#D0DDD8]">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8 text-[11px] text-gray-600">
            <div><span className="text-gray-400 block text-[10px]">Arrival</span><span className="text-gray-700 font-medium">May 2, 2023</span></div>
            <div><span className="text-gray-400 block text-[10px]">Departure</span><span className="text-gray-700 font-medium">May 3, 2023</span></div>
            <div><span className="text-gray-400 block text-[10px]">Rooms</span><span className="text-gray-700 font-medium">1</span></div>
            <div><span className="text-gray-400 block text-[10px]">Adults</span><span className="text-gray-700 font-medium">2</span></div>
            <div><span className="text-gray-400 block text-[10px]">Children</span><span className="text-gray-700 font-medium">0</span></div>
          </div>
          <button className="bg-[#C64A2C] text-white px-6 py-2.5 text-[12px] font-semibold tracking-wider uppercase hover:bg-[#A83E24] transition">
            Book Now
          </button>
        </div>
      </section>

      <footer className="bg-[#2D3B2D] text-white pt-14 pb-0">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="mb-6">
                <span className="block text-[9px] tracking-[0.2em] text-white/50 uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
                <span className="text-3xl text-white/90" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-4">
                322 Street Name, City, State 12345<br />
                Reservations: 123-456-789<br />
                Email: example@email.com
              </p>
              <div className="flex gap-4 text-white/50 text-sm">
                <a href="#" className="hover:text-white transition">f</a>
                <a href="#" className="hover:text-white transition">X</a>
                <a href="#" className="hover:text-white transition">
                  <svg className="w-4 h-4 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </a>
                <a href="#" className="hover:text-white transition">P</a>
                <a href="#" className="hover:text-white transition">
                  <svg className="w-4 h-4 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 3.993L9 16z" /></svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl italic text-white/90 mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 bg-white/10 border border-white/20 text-white/80 text-sm py-2.5 px-3 placeholder:text-white/30 outline-none focus:border-white/40" />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-white/10 border border-white/20 text-white/80 text-sm py-2.5 px-3 placeholder:text-white/30 outline-none focus:border-white/40" />
              </div>
              <div className="flex flex-col gap-2 text-[11px] text-white/50 mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-3.5 h-3.5" />
                  I Have Read And Agree To The Privacy Policy
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-3.5 h-3.5" />
                  Yes, I Would Like To Receive Emails With Exclusive Specials And Offers.
                </label>
              </div>
              <div className="flex items-center justify-between">
                <button className="bg-[#C64A2C] text-white px-6 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#A83E24] transition">
                  Submit
                </button>
                <a href="#" className="text-[11px] text-white/50 flex items-center gap-1 hover:text-white transition">
                  Get Notifications 🔔
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-5xl mx-auto px-8 py-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-white/40 tracking-wider uppercase">
            {["Contact", "Press", "Blog", "FAQs", "Event Calendar", "Privacy Policy", "Accessibility", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-white transition">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
