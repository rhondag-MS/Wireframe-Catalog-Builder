import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowRight, Quote } from "lucide-react";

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
      <header className="bg-[#1B2A4A]">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="text-white">
            <span className="text-lg font-bold tracking-[0.15em] uppercase">MADEUP</span>
            <span className="block text-[9px] tracking-[0.3em] text-white/60 -mt-1 uppercase">Hotel</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-[11px] text-white/80 tracking-wider uppercase">
            {["Rooms", "Specials", "Gallery", "Dining", "Meetings", "Weddings", "Go Local", "Our Hotel"].map((item) => (
              <a key={item} href="#" className="hover:text-white transition">{item}</a>
            ))}
          </nav>
          <button className="bg-[#C64A2C] text-white px-5 py-2 text-[11px] font-medium tracking-wider uppercase hover:bg-[#A83E24] transition">
            Book Your Stay
          </button>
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
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? "" : ""}`}>
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <img src={ch.image} alt={ch.title} className="w-full h-[450px] object-cover" />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-6xl font-bold text-[#E8E0D4]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{ch.number}</span>
                <h2 className="text-3xl text-[#2C2418] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{ch.title}</h2>
                <p className="text-[#8B7355] leading-relaxed text-lg">{ch.body}</p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-24 px-8 bg-[#2C2418] text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#C4A87C] text-sm tracking-[0.3em] uppercase mb-4">What We Offer</p>
            <h2 className="text-3xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Amenities & Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {amenityGroups.map((group) => (
              <div key={group.category}>
                <h3 className="text-lg font-bold text-[#C4A87C] mb-4 tracking-wider uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{group.category}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-white/60 flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#C4A87C] rounded-full" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <Quote className="w-10 h-10 text-[#E8E0D4] mx-auto mb-6" />
            <h2 className="text-3xl text-[#2C2418] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Recognized Excellence</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {awards.map((a) => (
              <div key={a.name} className="flex items-center gap-4 p-4 border border-[#E8E0D4]">
                <Award className="w-6 h-6 text-[#C4A87C]" />
                <div>
                  <p className="text-sm font-medium text-[#2C2418]">{a.name}</p>
                  <p className="text-xs text-[#8B7355]">{a.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-[#F3EDE4]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&h=500&fit=crop" alt="Accessible" className="w-full h-[350px] object-cover" />
          <div>
            <Accessibility className="w-8 h-8 text-[#C4A87C] mb-4" />
            <h2 className="text-3xl text-[#2C2418] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Every Guest Matters</h2>
            <p className="text-[#8B7355] leading-relaxed">
              Accessibility isn't an afterthought — it's woven into our story. ADA-compliant rooms,
              trained staff, and thoughtful design ensure every guest feels welcomed and valued.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl text-center text-[#2C2418] mb-12" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Common Questions</h2>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#E8E0D4]">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left">
                <span className="text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-[#8B7355] transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && <p className="pb-5 text-[#8B7355] text-sm leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="py-16 px-8 bg-[#1B2A4A] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <span className="text-lg font-bold tracking-[0.15em] uppercase">MADEUP</span>
              <span className="block text-[9px] tracking-[0.3em] text-white/50 -mt-1 uppercase">Hotel</span>
              <p className="text-sm text-white/40 mt-4">123 Main Street, San Jose, CA 95113</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-white/60">Quick Links</h4>
              <div className="space-y-2">{["Rooms", "Specials", "Gallery", "Dining"].map((l) => <a key={l} href="#" className="block text-sm text-white/40 hover:text-white transition">{l}</a>)}</div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-white/60">Explore</h4>
              <div className="space-y-2">{["Meetings", "Weddings", "Go Local", "Our Hotel"].map((l) => <a key={l} href="#" className="block text-sm text-white/40 hover:text-white transition">{l}</a>)}</div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 text-white/60">Contact</h4>
              <p className="text-sm text-white/40">Reservations: 123-456-7890</p>
              <p className="text-sm text-white/40 mt-1">info@madeuphotel.com</p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center text-xs text-white/30">&copy; 2025 Madeup Hotel. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
