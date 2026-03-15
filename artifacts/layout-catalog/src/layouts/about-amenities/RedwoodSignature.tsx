import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowRight, Plus, Minus } from "lucide-react";

const features = [
  { icon: Wifi, title: "Complimentary WiFi", description: "High-speed internet access throughout the hotel." },
  { icon: Car, title: "Valet Parking", description: "Convenient valet parking for all guests." },
  { icon: Dumbbell, title: "Fitness Center", description: "State-of-the-art center open 24/7." },
  { icon: UtensilsCrossed, title: "Fine Dining", description: "Award-winning local and international cuisine." },
  { icon: Waves, title: "Pool & Spa", description: "Heated pool and full-service spa." },
  { icon: Accessibility, title: "Accessible Rooms", description: "ADA-compliant rooms and facilities." },
];

const experiences = [
  { image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&h=600&fit=crop&q=80", title: "Luxurious Suites", description: "Spacious suites with premium bedding and breathtaking views." },
  { image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900&h=600&fit=crop", title: "Rooftop Lounge", description: "Panoramic city views with curated cocktails." },
  { image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&h=600&fit=crop&q=80", title: "Wellness Center", description: "Expert therapists, holistic treatments, total renewal." },
];

const awards = [
  { name: "TripAdvisor Travelers' Choice", year: "2025" },
  { name: "AAA Four Diamond Award", year: "2024" },
  { name: "Forbes Travel Guide", year: "2024" },
  { name: "Condé Nast Top Hotels", year: "2023" },
];

const faqs = [
  { question: "What amenities are included with my room?", answer: "All rooms include complimentary high-speed WiFi, premium bedding, in-room coffee maker, smart TV, and access to our fitness center and pool." },
  { question: "Is the hotel pet-friendly?", answer: "Yes! We welcome pets in designated rooms. A $50/night pet fee applies." },
  { question: "What accessibility features are offered?", answer: "Our hotel is fully ADA-compliant with accessible rooms, roll-in showers, visual alarms, and TTY devices." },
  { question: "What are check-in and check-out times?", answer: "Check-in at 3:00 PM, check-out at 11:00 AM. Early/late options available upon request." },
];

export default function RedwoodSignature() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header className="fixed top-12 left-0 right-0 z-50 bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <span className="text-lg font-light tracking-[0.5em] text-gray-900 uppercase">Maple</span>
          <nav className="hidden md:flex items-center gap-8 text-[13px] text-gray-500">
            {["About", "Rooms", "Dining", "Wellness", "Contact"].map((item) => (
              <a key={item} href="#" className="hover:text-gray-900 transition tracking-wide">{item}</a>
            ))}
          </nav>
          <button className="text-[13px] tracking-wider text-gray-900 border-b border-gray-900 pb-0.5 hover:text-gray-600 transition">RESERVE</button>
        </div>
      </header>

      <section className="h-screen relative">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop&q=80" alt="Hotel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute bottom-20 left-8 md:left-16">
          <p className="text-white/70 text-xs tracking-[0.4em] uppercase mb-3">San Jose, California</p>
          <h1 className="text-white text-5xl md:text-7xl font-light tracking-tight leading-none">
            Maple<br />Hotel
          </h1>
        </div>
      </section>

      <section className="py-32 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
            <div>
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase">About</p>
            </div>
            <div>
              <h2 className="text-4xl font-light text-gray-900 mb-8 leading-snug">
                An unparalleled blend of modern luxury and timeless elegance.
              </h2>
              <p className="text-gray-500 leading-relaxed text-lg">
                Nestled in the heart of the city, every detail is crafted to ensure your stay is nothing short of extraordinary.
                Whether for business or leisure, discover a sanctuary where comfort meets sophistication.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {features.map((f) => (
              <div key={f.title} className="group">
                <f.icon className="w-6 h-6 text-gray-300 mb-6 group-hover:text-gray-900 transition-colors" />
                <h3 className="text-sm font-medium text-gray-900 mb-2 tracking-wide">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {experiences.map((exp, i) => (
        <section key={exp.title} className={`py-0 ${i % 2 === 0 ? "" : ""}`}>
          <div className={`grid lg:grid-cols-2 ${i % 2 === 1 ? "direction-rtl" : ""}`}>
            <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <img src={exp.image} alt={exp.title} className="w-full h-[70vh] object-cover" />
            </div>
            <div className={`flex items-center px-8 lg:px-20 py-20 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <div>
                <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-4">0{i + 1}</p>
                <h3 className="text-3xl font-light text-gray-900 mb-6">{exp.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-8">{exp.description}</p>
                <a href="#" className="text-xs tracking-[0.2em] uppercase text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-600 transition inline-flex items-center gap-2">
                  Discover <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-32 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-8">Recognition</p>
          <div className="space-y-6">
            {awards.map((a) => (
              <div key={a.name} className="flex items-center justify-between py-4 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <Award className="w-5 h-5 text-gray-300" />
                  <span className="text-gray-900">{a.name}</span>
                </div>
                <span className="text-sm text-gray-400">{a.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto grid md:grid-cols-[1fr_2fr] gap-16 items-start">
          <div>
            <Accessibility className="w-6 h-6 text-gray-300 mb-4" />
            <p className="text-xs tracking-[0.3em] text-gray-400 uppercase">Accessibility</p>
          </div>
          <div>
            <h2 className="text-3xl font-light text-gray-900 mb-6">Inclusive hospitality for every guest.</h2>
            <p className="text-gray-500 leading-relaxed">
              We are committed to an inclusive experience. Our property features ADA-compliant rooms,
              accessible common areas, and trained staff to assist all guests.
            </p>
          </div>
        </div>
      </section>

      <section className="py-32 px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-12">FAQ</p>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-6 text-left">
                <span className="text-gray-900 font-light text-lg">{faq.question}</span>
                {openFaq === i ? <Minus className="w-4 h-4 text-gray-400" /> : <Plus className="w-4 h-4 text-gray-400" />}
              </button>
              {openFaq === i && <p className="pb-6 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="py-16 px-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-sm font-light tracking-[0.5em] text-gray-400 uppercase">Maple Hotel</span>
          <p className="text-xs text-gray-400">&copy; 2025 Maple Hotel. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-gray-900 transition">Privacy</a>
            <a href="#" className="hover:text-gray-900 transition">Terms</a>
            <a href="#" className="hover:text-gray-900 transition">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
