import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowRight, Phone, Bell } from "lucide-react";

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
      <header className="bg-[#3B4A2C] sticky top-[48px] z-50">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="text-white">
            <span className="block text-[9px] tracking-[0.2em] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
            <span className="text-2xl tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Esc<span className="text-lg">a</span>pe
            </span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            <nav className="flex items-center gap-7 text-[12px] text-white/90 tracking-wider uppercase">
              {["Accommodations", "Offers", "Gallery", "Dining", "Go Local", "Groups", "Our Hotel"].map((item) => (
                <a key={item} href="#" className="hover:text-white transition">{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 text-white/90">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">123-456-7890</span>
            </div>
            <button className="bg-[#C64A2C] text-white px-5 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#B5432A] transition">
              Book Your Stay
            </button>
          </div>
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

      <section className="bg-[#F5F2ED] pt-12 pb-8 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="grid md:grid-cols-2 gap-16 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#3B4A2C]/20" />
            {highlights.slice(0, 2).map((item) => (
              <div key={item.title}>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl text-[#3B4A2C] tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{item.title}</h3>
                    <ArrowRight className="w-4 h-4 text-[#3B4A2C]/60" />
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                </div>
                <div className="overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-64 object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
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
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-10">
            {features.map((f) => (
              <div key={f.title} className="text-center">
                <f.icon className="w-6 h-6 text-gray-400 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">{f.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <h2 className="text-2xl text-gray-900 text-center mb-12 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            More Amenities
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {moreAmenities.map((a) => (
              <div key={a} className="bg-white px-4 py-3 text-center text-sm text-gray-600 border border-gray-200">
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="grid lg:grid-cols-[3fr_2fr]">
            <div className="overflow-hidden">
              <img src={highlights[2].image} alt={highlights[2].title} className="w-full h-[500px] object-cover" />
            </div>
            <div className="bg-[#F5F2ED] p-12 lg:p-16 flex items-center">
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
        </div>
      </section>

      <section className="py-14 px-8 bg-[#3B4A2C] text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl text-center mb-12 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Awards & Recognition
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {awards.map((a) => (
              <div key={a.name} className="text-center w-44">
                <Award className="w-6 h-6 text-amber-400 mx-auto mb-3" />
                <p className="text-sm font-medium">{a.name}</p>
                <p className="text-xs text-white/60 mt-1">{a.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="grid lg:grid-cols-2 gap-0">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop" alt="Accessible room" className="w-full h-full object-cover" />
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <Accessibility className="w-7 h-7 text-[#3B4A2C]/40 mb-4" />
              <h2 className="text-2xl text-gray-900 mb-4 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Accessibility</h2>
              <div className="w-8 h-0.5 bg-black mb-6" />
              <p className="text-gray-500 leading-relaxed mb-6">
                We are committed to providing an inclusive experience. Our property features ADA-compliant rooms,
                accessible common areas, and staff trained to assist guests with mobility, visual, and hearing needs.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-sm text-[#3B4A2C] font-semibold uppercase tracking-wider hover:gap-3 transition-all">
                View All ADA Rooms <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-8 bg-[#F5F2ED]">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl text-gray-900 text-center mb-10 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-0">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b border-gray-300">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left">
                    <span className="text-gray-900 font-medium">{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && <p className="pb-5 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#3B4A2C] pt-14 pb-0">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="mb-6">
                <span className="block text-[9px] tracking-[0.2em] text-white/70 uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
                <span className="text-3xl text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
              </div>
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                322 Street Name, City, State 12345<br />
                Reservations: 123-456-789<br />
                Email: example@email.com
              </p>
              <div className="flex gap-4 text-white/70 text-sm">
                <a href="#" className="hover:text-white transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="hover:text-white transition font-bold text-xs flex items-center">X</a>
                <a href="#" className="hover:text-white transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="#" className="hover:text-white transition font-bold text-xs flex items-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
                </a>
                <a href="#" className="hover:text-white transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 3.993L9 16z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl text-white mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 bg-transparent border border-white/30 text-white text-sm py-2.5 px-3 placeholder:text-white/50 outline-none focus:border-white/60" />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-transparent border border-white/30 text-white text-sm py-2.5 px-3 placeholder:text-white/50 outline-none focus:border-white/60" />
              </div>
              <div className="flex flex-col gap-2 text-[11px] text-white/70 mb-4">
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
                <button className="bg-[#C64A2C] text-white px-6 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#B5432A] transition">
                  Submit
                </button>
                <a href="#" className="text-[11px] text-white/70 flex items-center gap-1 hover:text-white transition">
                  Get Notifications <Bell className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20">
          <div className="max-w-5xl mx-auto px-8 py-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-white/70 tracking-wider uppercase">
            {["Contact", "Press", "Blog", "FAQs", "Event Calendar", "Privacy Policy", "Accessibility", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-white transition">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
