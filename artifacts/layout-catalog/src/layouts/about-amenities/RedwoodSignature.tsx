import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, ArrowRight, Plus, Minus, Facebook, Instagram, Youtube } from "lucide-react";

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
      <header className="fixed top-12 left-0 right-0 z-50 bg-[#3D4A3A] text-white">
        <div className="max-w-7xl mx-auto px-8 h-14 flex items-center justify-between">
          <div className="flex-shrink-0">
            <span className="text-xl tracking-[0.15em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
            <span className="block text-[8px] tracking-[0.35em] text-white/70 -mt-1 uppercase">Hotel</span>
          </div>
          <nav className="hidden lg:flex items-center gap-5 text-[11px] tracking-wider uppercase">
            {["About Us", "Rooms", "Dining", "Meetings & Events", "Offers"].map((item) => (
              <a key={item} href="#" className="hover:text-white/70 transition">{item}</a>
            ))}
            <a href="#" className="hover:text-white/70 transition flex items-center gap-1">
              Explore <ChevronDown className="w-3 h-3" />
            </a>
            {["Gallery", "FAQs"].map((item) => (
              <a key={item} href="#" className="hover:text-white/70 transition">{item}</a>
            ))}
          </nav>
          <button className="bg-[#C2703E] hover:bg-[#A85E33] text-white px-5 py-2.5 text-[11px] font-bold tracking-wider uppercase transition flex-shrink-0">
            Book Your Stay
          </button>
        </div>
      </header>

      <section className="h-screen relative">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop&q=80" alt="Hotel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-1/3 left-8 md:left-16">
          <h1 className="text-white text-3xl md:text-5xl uppercase tracking-wider leading-snug font-light">
            Marketing<br />Message<br />Goes Here
          </h1>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">About</p>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-[1.15]">
                An unparalleled blend of modern luxury and timeless elegance.
              </h2>
              <div className="w-16 h-px bg-[#C2703E] mb-8" />
              <p className="text-gray-500 leading-relaxed text-lg mb-6">
                Nestled in the heart of the city, every detail is crafted to ensure your stay is nothing short of extraordinary.
                Whether for business or leisure, discover a sanctuary where comfort meets sophistication.
              </p>
              <a href="#" className="text-xs tracking-[0.2em] uppercase text-gray-900 border-b border-gray-900 pb-1 hover:text-[#C2703E] hover:border-[#C2703E] transition inline-flex items-center gap-2">
                Our Story <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&h=500&fit=crop&q=80" alt="Hotel lobby" className="w-full h-[450px] object-cover" />
              <div className="absolute -bottom-6 -left-6 bg-[#3D4A3A] text-white px-8 py-5">
                <p className="text-3xl font-light" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>40+</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/70">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 px-8 overflow-hidden" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=800&fit=crop&q=60")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(0.3) sepia(0.4)' }} />
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Cpath d='M200 50 C200 50 220 120 200 200 C180 280 200 350 200 350' stroke='%234a5e3a' fill='none' stroke-width='2' opacity='0.5'/%3E%3Cpath d='M200 100 C200 100 160 130 130 120' stroke='%234a5e3a' fill='none' stroke-width='1.5' opacity='0.4'/%3E%3Cpath d='M200 140 C200 140 240 160 260 150' stroke='%234a5e3a' fill='none' stroke-width='1.5' opacity='0.4'/%3E%3Cpath d='M200 180 C200 180 155 200 140 195' stroke='%234a5e3a' fill='none' stroke-width='1.5' opacity='0.4'/%3E%3Cpath d='M200 220 C200 220 250 235 265 225' stroke='%234a5e3a' fill='none' stroke-width='1.5' opacity='0.4'/%3E%3Cellipse cx='130' cy='115' rx='25' ry='15' fill='%234a5e3a' opacity='0.06' transform='rotate(-20 130 115)'/%3E%3Cellipse cx='265' cy='145' rx='30' ry='18' fill='%234a5e3a' opacity='0.06' transform='rotate(15 265 145)'/%3E%3Cellipse cx='135' cy='190' rx='28' ry='16' fill='%234a5e3a' opacity='0.06' transform='rotate(-15 135 190)'/%3E%3Cellipse cx='270' cy='220' rx='25' ry='14' fill='%234a5e3a' opacity='0.06' transform='rotate(20 270 220)'/%3E%3C/svg%3E")`,
          backgroundSize: '400px 400px'
        }} />
        <div className="relative max-w-7xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-[#3D4A3A]/50 uppercase mb-10">Features & Amenities</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
            {features.map((f) => (
              <div key={f.title} className="group">
                <f.icon className="w-6 h-6 text-[#3D4A3A]/30 mb-6 group-hover:text-[#3D4A3A] transition-colors" />
                <h3 className="text-sm font-medium text-gray-900 mb-2 tracking-wide">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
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

      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-8">Recognition</p>
          <div className="space-y-4">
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

      <section className="py-16 px-8 bg-gray-50">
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

      <section className="py-20 px-8">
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

      <footer className="bg-[#F5F0E8] text-[#3D4A3A] px-8">
        <div className="max-w-3xl mx-auto text-center pt-16 pb-6">
          <div className="mb-6">
            <span className="text-3xl tracking-[0.15em] block" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
            <span className="block text-xs tracking-[0.35em] text-[#3D4A3A]/60 mt-1 uppercase">Hotel</span>
          </div>
          <p className="text-sm text-[#3D4A3A]/70 mb-2">322 Street name, City, State 91505</p>
          <p className="text-sm text-[#3D4A3A]/70">
            Reservations: <a href="tel:1234567890" className="text-[#C2703E] hover:underline">123.456.7890</a>
            {" | "}
            Email: <a href="mailto:example@email.com" className="text-[#C2703E] hover:underline">example@email.com</a>
          </p>

          <hr className="border-[#3D4A3A]/20 my-8" />

          <div className="flex justify-center gap-8 text-[12px] tracking-wider uppercase mb-8">
            {["Contact Us", "Careers", "Blog", "FAQs"].map((link) => (
              <a key={link} href="#" className="hover:text-[#C2703E] transition">{link}</a>
            ))}
          </div>

          <div className="flex justify-center gap-5 mb-8">
            <a href="#" className="text-[#3D4A3A]/60 hover:text-[#3D4A3A] transition"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-[#3D4A3A]/60 hover:text-[#3D4A3A] transition"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-[#3D4A3A]/60 hover:text-[#3D4A3A] transition">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a4.954 4.954 0 00-.962 2.922c0 2.738 2.213 4.96 4.942 4.96 1.398 0 2.66-.587 3.559-1.523L12 18.202l2.498-2.86a4.942 4.942 0 003.56 1.523c2.728 0 4.942-2.222 4.942-4.96a4.955 4.955 0 00-.963-2.922L24 6.848h-4.36a13.573 13.573 0 00-7.634-2.553zM5.943 15.241a3.63 3.63 0 01-3.618-3.627 3.63 3.63 0 013.618-3.627 3.63 3.63 0 013.618 3.627 3.63 3.63 0 01-3.618 3.627zm12.114 0a3.63 3.63 0 01-3.618-3.627 3.63 3.63 0 013.618-3.627 3.63 3.63 0 013.618 3.627 3.63 3.63 0 01-3.618 3.627zM5.943 9.292a2.322 2.322 0 100 4.644 2.322 2.322 0 000-4.644zm12.114 0a2.322 2.322 0 100 4.644 2.322 2.322 0 000-4.644z" />
              </svg>
            </a>
            <a href="#" className="text-[#3D4A3A]/60 hover:text-[#3D4A3A] transition"><Youtube className="w-5 h-5" /></a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-[#3D4A3A]/50 pb-6">
            <a href="#" className="hover:text-[#3D4A3A] transition">Privacy Policy</a>
            <a href="#" className="hover:text-[#3D4A3A] transition">Sitemap</a>
            <a href="#" className="hover:text-[#3D4A3A] transition">Accessibility</a>
            <span>&copy; 2025 Madeup Hotel. All Rights Reserved</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
