import { useState } from "react";
import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility, Award, ChevronDown, Users, Monitor, CalendarCheck, ChevronLeft, ChevronRight, Phone, Mail, MapPin } from "lucide-react";

const features = [
  { icon: Wifi, title: "Complimentary WiFi", description: "High-speed internet access throughout the hotel and in all guest rooms." },
  { icon: Car, title: "Valet Parking", description: "Convenient valet parking services available for all guests during their stay." },
  { icon: Dumbbell, title: "Fitness Center", description: "State-of-the-art fitness center open 24/7 with modern equipment." },
  { icon: UtensilsCrossed, title: "Fine Dining", description: "Award-winning restaurant serving local and international cuisine." },
  { icon: Waves, title: "Pool & Spa", description: "Heated outdoor pool and full-service spa for ultimate relaxation." },
  { icon: Accessibility, title: "Accessible Rooms", description: "ADA-compliant rooms and facilities for guests with special needs." },
];

const moreAmenities = ["24-hour room service", "Business center", "Concierge services", "Laundry & dry cleaning", "Airport shuttle", "Pet-friendly rooms"];

const slides = [
  { image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=500&fit=crop&q=80", title: "Luxurious Suites", subtitle: "Premium Comfort", description: "Our spacious suites feature premium bedding, elegant furnishings, and breathtaking views." },
  { image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=500&fit=crop", title: "Rooftop Lounge", subtitle: "Exclusive Experience", description: "Enjoy panoramic city views from our rooftop lounge with curated drinks and light bites." },
  { image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=500&fit=crop&q=80", title: "Wellness Center", subtitle: "Rejuvenate & Restore", description: "Full-service wellness center with massages, facials, and holistic treatments." },
];

const awards = [
  { name: "TripAdvisor Travelers' Choice", year: "2025" },
  { name: "AAA Four Diamond Award", year: "2024" },
  { name: "Forbes Travel Guide", year: "2024" },
  { name: "Condé Nast Top Hotels", year: "2023" },
  { name: "World Luxury Hotel Award", year: "2023" },
];

const services = [
  { icon: Users, title: "Group Concierge", description: "Dedicated concierge team for group travel coordination.", image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=250&fit=crop" },
  { icon: Monitor, title: "Audiovisual", description: "State-of-the-art AV equipment and technical support.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop" },
  { icon: CalendarCheck, title: "Event Managers", description: "Experienced event managers for your perfect gathering.", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=250&fit=crop" },
];

const faqs = [
  { question: "What amenities are included with my room?", answer: "All rooms include complimentary high-speed WiFi, premium bedding, in-room coffee maker, smart TV with streaming services, and access to our fitness center and pool." },
  { question: "Is the hotel pet-friendly?", answer: "Yes! We welcome well-behaved pets in designated pet-friendly rooms. A pet fee of $50 per night applies." },
  { question: "What accessibility features does the hotel offer?", answer: "Our hotel is fully ADA-compliant with accessible guest rooms, roll-in showers, lowered fixtures, visual alarms, and TTY devices." },
  { question: "What are the check-in and check-out times?", answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request." },
];

export default function MapleSignature() {
  const [current, setCurrent] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const slide = slides[current];

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white sticky top-12 z-50 border-b" style={{ borderColor: "#84A5BD40" }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-1.5 text-[12px]" style={{ color: "#143B60" }}>
              <Phone className="w-3.5 h-3.5" />
              <span>123-456-7890</span>
            </div>
            <div className="text-center" style={{ color: "#143B60" }}>
              <span className="text-2xl tracking-[0.15em] italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>ESCAPE</span>
              <span className="block text-[9px] tracking-[0.35em] uppercase -mt-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
            </div>
            <button className="border px-5 py-2 text-[12px] tracking-wider transition" style={{ borderColor: "#143B60", color: "#143B60" }}>
              Book Now
            </button>
          </div>
          <nav className="flex items-center justify-center gap-8 pb-3 text-[11px] tracking-[0.15em] uppercase" style={{ color: "#143B60" }}>
            {["About Us", "Rooms", "Dining", "Meetings & Events", "Offers", "Explore", "Gallery"].map((item) => (
              <a key={item} href="#" className="hover:opacity-70 transition" style={item === "About Us" ? { color: "#136456", borderBottom: "1px solid #136456", paddingBottom: "2px" } : {}}>{item}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative w-full h-[550px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1440&h=640&fit=crop" alt="Hotel exterior" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ backgroundColor: "#143B6050" }} />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-2xl" style={{ color: "#F0E9E1", fontFamily: "'Playfair Display', Georgia, serif" }}>Welcome Message Goes Here</p>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.25em] mb-4" style={{ color: "#136456" }}>Welcome to Escape Hotel</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6" style={{ color: "#143B60" }}>Experience Luxury & Comfort</h2>
          <div className="w-16 h-px mx-auto mb-6" style={{ backgroundColor: "#136456" }} />
          <p className="leading-relaxed text-lg" style={{ color: "#84A5BD" }}>
            Nestled in the heart of the city, Escape Hotel offers an unparalleled blend of modern luxury and timeless elegance.
            From our meticulously designed rooms to our world-class amenities, every detail is crafted to ensure your stay is nothing short of extraordinary.
          </p>
        </div>
      </section>

      <section className="py-10 px-4" style={{ backgroundColor: "#F7F3EF" }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-3" style={{ color: "#143B60" }}>Features and Amenities</h2>
          <div className="w-16 h-px mx-auto mb-12" style={{ backgroundColor: "#136456" }} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {features.map((feature) => (
              <div key={feature.title} className="text-center bg-white p-8 border" style={{ borderColor: "#84A5BD30" }}>
                <div className="w-14 h-14 mx-auto mb-4 border-2 rounded-full flex items-center justify-center" style={{ borderColor: "#136456" }}>
                  <feature.icon className="w-6 h-6" style={{ color: "#136456" }} />
                </div>
                <h3 className="text-base font-semibold mb-2 uppercase tracking-wide" style={{ color: "#143B60" }}>{feature.title}</h3>
                <p className="text-sm" style={{ color: "#84A5BD" }}>{feature.description}</p>
              </div>
            ))}
          </div>
          <div className="border-t pt-8" style={{ borderColor: "#84A5BD30" }}>
            <h3 className="text-lg font-semibold mb-4 text-center uppercase tracking-wide" style={{ color: "#143B60" }}>More Room Amenities</h3>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mx-auto">
              {moreAmenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2 text-sm" style={{ color: "#84A5BD" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#136456" }} />{amenity}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="relative overflow-hidden aspect-[4/3]">
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: "#136456" }}>{slide.subtitle}</p>
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4" style={{ color: "#143B60" }}>{slide.title}</h3>
              <div className="w-12 h-px mb-4" style={{ backgroundColor: "#136456" }} />
              <p className="leading-relaxed mb-6" style={{ color: "#84A5BD" }}>{slide.description}</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <button onClick={() => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1))} className="w-10 h-10 border-2 flex items-center justify-center transition" style={{ borderColor: "#143B60", color: "#143B60" }}>
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-sm font-serif" style={{ color: "#84A5BD" }}>{current + 1} / {slides.length}</span>
                  <button onClick={() => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1))} className="w-10 h-10 border-2 flex items-center justify-center transition" style={{ borderColor: "#143B60", color: "#143B60" }}>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
                <a href="#" className="border px-6 py-2.5 text-[12px] tracking-[0.15em] uppercase transition hover:opacity-80" style={{ borderColor: "#143B60", color: "#143B60" }}>
                  View All Rooms
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 text-white" style={{ backgroundColor: "#143B60" }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-3">Awards and Accolades</h2>
          <div className="w-16 h-px mx-auto mb-12" style={{ backgroundColor: "#84BDB3" }} />
          <div className="flex flex-wrap justify-center gap-10">
            {awards.map((award) => (
              <div key={award.name} className="text-center w-40">
                <div className="w-16 h-16 mx-auto mb-3 border rounded-full flex items-center justify-center" style={{ borderColor: "#84BDB3" }}>
                  <Award className="w-7 h-7" style={{ color: "#84BDB3" }} />
                </div>
                <p className="text-sm font-medium" style={{ color: "#F0E9E1" }}>{award.name}</p>
                <p className="text-xs mt-1" style={{ color: "#84A5BD" }}>{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop" alt="Accessible room" className="w-full h-full object-cover" />
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Accessibility className="w-8 h-8" style={{ color: "#136456" }} />
              <h2 className="text-3xl font-serif font-bold" style={{ color: "#143B60" }}>Hotel Accessibility</h2>
            </div>
            <div className="w-12 h-px mb-4" style={{ backgroundColor: "#136456" }} />
            <p className="leading-relaxed mb-4" style={{ color: "#84A5BD" }}>
              We are committed to providing an inclusive and welcoming experience for all guests.
              Our property features ADA-compliant rooms, accessible common areas, and assistive services.
            </p>
            <p className="leading-relaxed" style={{ color: "#84A5BD" }}>
              Our staff is trained to assist guests with mobility, visual, and hearing needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 px-4" style={{ backgroundColor: "#F7F3EF" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="bg-white overflow-hidden border" style={{ borderColor: "#84A5BD30" }}>
                <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <service.icon className="w-5 h-5" style={{ color: "#136456" }} />
                    <h3 className="text-base font-semibold uppercase tracking-wide" style={{ color: "#143B60" }}>{service.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "#84A5BD" }}>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-3" style={{ color: "#143B60" }}>FAQs</h2>
          <div className="w-16 h-px mx-auto mb-10" style={{ backgroundColor: "#136456" }} />
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border" style={{ borderColor: "#84A5BD40" }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="font-medium" style={{ color: "#143B60" }}>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${openFaq === i ? "rotate-180" : ""}`} style={{ color: "#84A5BD" }} />
                </button>
                {openFaq === i && <div className="px-6 pb-4"><p className="text-sm leading-relaxed" style={{ color: "#84A5BD" }}>{faq.answer}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative text-white">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1440&h=500&fit=crop&q=80" alt="Mountains" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ backgroundColor: "#143B60", opacity: 0.9 }} />
        </div>
        <div className="relative z-10 pt-14 pb-0">
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid md:grid-cols-4 gap-10 mb-10">
              <div>
                <p className="text-lg font-bold mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#F0E9E1" }}>Logo</p>
                <h3 className="text-xl font-bold tracking-wide uppercase mb-6" style={{ color: "#F0E9E1" }}>Sign Up For Exclusive News</h3>
                <div className="flex gap-2 mb-3">
                  <input type="email" placeholder="Enter your email" className="flex-1 border text-sm py-2.5 px-3 outline-none" style={{ backgroundColor: "#84A5BD20", borderColor: "#84A5BD40", color: "#F0E9E1" }} />
                  <button className="border px-4 py-2.5 text-[12px] tracking-wider transition hover:opacity-80" style={{ backgroundColor: "#13645680", borderColor: "#84BDB340", color: "#F0E9E1" }}>
                    Subscribe
                  </button>
                </div>
                <p className="text-[10px] leading-relaxed" style={{ color: "#84A5BD80" }}>
                  By subscribing you agree to with our <a href="#" className="underline">Privacy Policy</a> and provide consent to receive updates from our company.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-4" style={{ color: "#F0E9E1" }}>Contact Us</h4>
                <div className="space-y-3 text-sm" style={{ color: "#84BDB3" }}>
                  <p>322 Street name, City, State 91505</p>
                  <p>123.456.7890</p>
                  <p>example@email.com</p>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-4" style={{ color: "#F0E9E1" }}>Links</h4>
                <div className="space-y-2">
                  {["Contact Us", "Careers", "Blog", "FAQs", "Accessibility"].map((l) => (
                    <a key={l} href="#" className="block text-sm transition hover:opacity-70" style={{ color: "#84BDB3" }}>{l}</a>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-4" style={{ color: "#F0E9E1" }}>Follow Us</h4>
                <div className="space-y-3">
                  {[
                    { name: "Facebook", icon: "f" },
                    { name: "Instagram", icon: "ig" },
                    { name: "Twitter", icon: "X" },
                    { name: "Youtube", icon: "yt" },
                  ].map((s) => (
                    <a key={s.name} href="#" className="flex items-center gap-3 text-sm transition hover:opacity-70" style={{ color: "#84BDB3" }}>
                      <span className="w-6 h-6 border rounded-full flex items-center justify-center text-[10px]" style={{ borderColor: "#84BDB340" }}>{s.icon}</span>
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="border-t" style={{ borderColor: "#84A5BD30" }}>
            <div className="max-w-6xl mx-auto px-8 py-4 flex flex-wrap items-center justify-between text-[11px]" style={{ color: "#84A5BD80" }}>
              <span>&copy; 2025 Escape Hotel. All Rights Reserved</span>
              <div className="flex gap-6">
                {["Privacy Policy", "Terms of Service", "Sitemap"].map((l) => (
                  <a key={l} href="#" className="underline hover:opacity-70 transition">{l}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
