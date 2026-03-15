import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowRight, Phone } from "lucide-react";

const features = [
  { icon: Wifi, title: "Complimentary WiFi", description: "High-speed internet access throughout the hotel and in all guest rooms." },
  { icon: Car, title: "Valet Parking", description: "Convenient valet parking services available for all guests during their stay." },
  { icon: Dumbbell, title: "Fitness Center", description: "State-of-the-art fitness center open 24/7 with modern equipment." },
  { icon: UtensilsCrossed, title: "Fine Dining", description: "Award-winning restaurant serving local and international cuisine." },
  { icon: Waves, title: "Pool & Spa", description: "Heated outdoor pool and full-service spa for ultimate relaxation." },
  { icon: Accessibility, title: "Accessible Rooms", description: "ADA-compliant rooms and facilities for guests with special needs." },
];

const highlights = [
  {
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=600&fit=crop&q=80",
    title: "Rooms & Suites",
    description: "Thoughtfully designed spaces with premium bedding, floor-to-ceiling windows, and curated city views.",
  },
  {
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&q=80",
    title: "Dining",
    description: "From morning espresso to late-night plates, our culinary program celebrates seasonal, locally sourced ingredients.",
  },
  {
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop&q=80",
    title: "Wellness",
    description: "A holistic approach to renewal. Our spa and fitness offerings are designed for the modern urban traveler.",
  },
];

const awards = [
  { name: "TripAdvisor Travelers' Choice", year: "2025" },
  { name: "AAA Four Diamond Award", year: "2024" },
  { name: "Forbes Travel Guide", year: "2024" },
  { name: "Condé Nast Top Hotels", year: "2023" },
  { name: "World Luxury Hotel Award", year: "2023" },
];

const moreAmenities = ["24-hour room service", "Business center", "Concierge services", "Laundry & dry cleaning", "Airport shuttle", "Pet-friendly rooms", "Smart TV", "In-room coffee maker", "Premium bedding", "Rooftop lounge"];

const faqs = [
  { question: "What amenities are included with my room?", answer: "All rooms include complimentary high-speed WiFi, premium bedding, in-room coffee maker, smart TV with streaming services, and access to our fitness center and pool." },
  { question: "Is the hotel pet-friendly?", answer: "Yes! We welcome well-behaved pets in designated pet-friendly rooms. A pet fee of $50 per night applies." },
  { question: "What accessibility features does the hotel offer?", answer: "Our hotel is fully ADA-compliant with accessible guest rooms, roll-in showers, lowered fixtures, visual alarms, and TTY devices." },
  { question: "What are the check-in and check-out times?", answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request." },
];

export default function WalnutSignature() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between py-2 border-b border-gray-100 text-xs text-gray-500">
            <span>RESERVATIONS: 888-664-1234</span>
            <button className="bg-black text-white px-5 py-1.5 text-xs font-medium tracking-wider">CHECK AVAILABILITY</button>
          </div>
          <div className="flex items-center justify-between h-16">
            <div />
            <h1 className="text-center">
              <span className="text-2xl tracking-[0.15em] text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
              <span className="block text-[10px] tracking-[0.4em] text-gray-400 -mt-1">hotel</span>
            </h1>
            <div />
          </div>
          <nav className="flex items-center justify-center gap-8 pb-3 text-xs text-gray-600 tracking-wider">
            {["ROOMS & SUITES", "OFFERS", "GALLERY", "DINING", "GO LOCAL", "GROUPS", "OUR HOTEL"].map((item) => (
              <a key={item} href="#" className="hover:text-black transition">{item}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative w-full h-[75vh]">
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1600&h=900&fit=crop&q=80"
          alt="City skyline at dusk"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-amber-300 text-sm tracking-[0.3em] uppercase mb-3">YOUR AWESOME</p>
          <h2 className="text-white text-3xl md:text-5xl font-light tracking-wide uppercase">MARKETING MESSAGE HERE</h2>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 border-b border-gray-100">
          {highlights.slice(0, 2).map((item, i) => (
            <div key={item.title} className={`grid grid-cols-2 ${i === 0 ? "border-r border-gray-100" : ""}`}>
              <div className="aspect-square overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-3">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                <a href="#" className="text-xs text-gray-900 uppercase tracking-wider mt-4 inline-flex items-center gap-1 hover:gap-2 transition-all">
                  Learn More <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl text-gray-900 mb-6 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            About & Amenities
          </h2>
          <div className="w-12 h-0.5 bg-black mx-auto mb-8" />
          <p className="text-gray-500 leading-relaxed text-lg max-w-2xl mx-auto">
            Nestled in the heart of the city, Madeup Hotel offers an unparalleled blend of modern luxury and timeless elegance.
            Every detail is crafted to ensure your stay is nothing short of extraordinary.
          </p>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-10">
          {features.map((f) => (
            <div key={f.title} className="text-center">
              <f.icon className="w-6 h-6 text-gray-400 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">{f.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl text-gray-900 text-center mb-12 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            More Amenities
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {moreAmenities.map((a) => (
              <div key={a} className="bg-white px-4 py-3 text-center text-sm text-gray-600 border border-gray-100">
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative">
        <div className="grid lg:grid-cols-[3fr_2fr]">
          <div className="overflow-hidden">
            <img src={highlights[2].image} alt={highlights[2].title} className="w-full h-[500px] object-cover" />
          </div>
          <div className="bg-white p-12 lg:p-16 flex items-center">
            <div>
              <h3 className="text-2xl text-gray-900 mb-4 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{highlights[2].title}</h3>
              <div className="w-8 h-0.5 bg-black mb-6" />
              <p className="text-gray-500 leading-relaxed mb-6">{highlights[2].description}</p>
              <a href="#" className="text-xs text-gray-900 uppercase tracking-wider inline-flex items-center gap-1 hover:gap-2 transition-all font-medium">
                Explore <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl text-center mb-12 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Awards & Recognition
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {awards.map((a) => (
              <div key={a.name} className="text-center w-44">
                <Award className="w-6 h-6 text-amber-400 mx-auto mb-3" />
                <p className="text-sm font-medium">{a.name}</p>
                <p className="text-xs text-gray-400 mt-1">{a.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop" alt="Accessible room" className="w-full h-[350px] object-cover" />
          <div>
            <Accessibility className="w-7 h-7 text-gray-300 mb-4" />
            <h2 className="text-2xl text-gray-900 mb-4 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Accessibility</h2>
            <div className="w-8 h-0.5 bg-black mb-6" />
            <p className="text-gray-500 leading-relaxed">
              We are committed to providing an inclusive experience. Our property features ADA-compliant rooms,
              accessible common areas, and staff trained to assist guests with mobility, visual, and hearing needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl text-gray-900 text-center mb-10 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-0">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-200">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left">
                  <span className="text-gray-900 font-medium">{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && <p className="pb-5 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-gray-100 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-lg tracking-[0.15em] text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</p>
            <p className="text-[10px] tracking-[0.4em] text-gray-400">hotel</p>
          </div>
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-gray-900 transition">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900 transition">Terms</a>
            <a href="#" className="hover:text-gray-900 transition">Sitemap</a>
          </div>
          <p className="text-xs text-gray-400">&copy; 2025 Madeup Hotel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
