import { useState } from "react";
import {
  Phone, Mail, MapPin, ChevronDown, ChevronLeft, ChevronRight,
  Star, Calendar, Users, BedDouble, UtensilsCrossed, Waves,
  Mountain, Quote, ArrowRight, Clock, Heart,
  Sparkles, Instagram, Facebook, Twitter, ChevronUp
} from "lucide-react";

const colors = {
  cream: "#E8E5D4",
  sage: "#A1A08E",
  darkOlive: "#4F5243",
  brown: "#6B5040",
  black: "#0A0A0A",
  white: "#FFFFFF",
  creamLight: "#F2F0E6",
  brownLight: "#8B7355",
};

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600&h=900&fit=crop&q=80",
    subtitle: "Welcome to",
    title: "Sun, Sand, & Smiles",
    description: "Your perfect coastal getaway awaits",
  },
  {
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600&h=900&fit=crop&q=80",
    subtitle: "Experience",
    title: "Luxury Reimagined",
    description: "Where every moment becomes a memory",
  },
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop&q=80",
    subtitle: "Discover",
    title: "Coastal Elegance",
    description: "A sanctuary of comfort and style",
  },
];

const adventures = [
  { image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&h=400&fit=crop", title: "Beach & Water Sports", description: "Surf, kayak, or simply relax on pristine sandy beaches." },
  { image: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=600&h=400&fit=crop", title: "Spa & Wellness", description: "Rejuvenate with our signature treatments and thermal pools." },
  { image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", title: "Culinary Journeys", description: "Savor locally-sourced cuisine crafted by award-winning chefs." },
  { image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop", title: "Nature Excursions", description: "Explore trails, vineyards, and the beauty of Monterey Bay." },
];

const rooms = [
  { image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop&q=80", name: "Ocean View Suite", type: "Suite", price: "From $450/night" },
  { image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop&q=80", name: "Garden Deluxe Room", type: "Deluxe", price: "From $320/night" },
  { image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop&q=80", name: "Presidential Suite", type: "Premium", price: "From $750/night" },
];

const diningOptions = [
  { image: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600&h=400&fit=crop", name: "The Coastal Kitchen", cuisine: "Seafood & Pacific Rim", hours: "7:00 AM – 10:00 PM" },
  { image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&h=400&fit=crop", name: "Sunset Lounge & Bar", cuisine: "Craft Cocktails & Small Plates", hours: "4:00 PM – 12:00 AM" },
  { image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop", name: "La Terrazza", cuisine: "Italian Fine Dining", hours: "5:30 PM – 10:00 PM" },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=400&fit=crop",
];

const events = [
  { date: "Mar 22", title: "Wine & Jazz Evening", time: "7:00 PM", location: "Sunset Lounge" },
  { date: "Apr 5", title: "Spring Garden Party", time: "3:00 PM", location: "Hotel Gardens" },
  { date: "Apr 18", title: "Chef's Table Experience", time: "6:30 PM", location: "La Terrazza" },
];

const faqs = [
  { question: "What are the check-in and check-out times?", answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability." },
  { question: "Is there parking available?", answer: "Yes, we offer complimentary self-parking and valet parking ($35/night). Electric vehicle charging stations are also available." },
  { question: "Do you offer airport shuttle service?", answer: "We provide complimentary shuttle service to and from Monterey Regional Airport. Please contact the front desk to arrange your transfer." },
  { question: "Are pets allowed?", answer: "Yes! We are a pet-friendly hotel. We welcome dogs up to 50 lbs with a $50 per night pet fee. Pet beds and bowls are provided." },
];

const testimonials = [
  { name: "Sarah & James M.", location: "San Francisco, CA", text: "An absolutely magical experience. The ocean views from our suite were breathtaking, and the staff made us feel like royalty.", rating: 5 },
  { name: "Michael R.", location: "Portland, OR", text: "The spa treatments were world-class. I've never felt so relaxed. Already planning our return trip!", rating: 5 },
  { name: "The Chen Family", location: "Los Angeles, CA", text: "Perfect family vacation. The kids loved the beach activities and we loved the fine dining. Something for everyone.", rating: 5 },
];

const blogs = [
  { image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop", title: "10 Must-Visit Spots in Monterey", date: "March 10, 2026", category: "Local Guide" },
  { image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&h=300&fit=crop", title: "The Art of Relaxation: Our Spa Philosophy", date: "March 5, 2026", category: "Wellness" },
  { image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=300&fit=crop", title: "Farm-to-Table: Meet Our Executive Chef", date: "February 28, 2026", category: "Dining" },
];

const highlights = [
  { icon: Waves, label: "Oceanfront", value: "Private Beach" },
  { icon: UtensilsCrossed, label: "Dining", value: "3 Restaurants" },
  { icon: Sparkles, label: "Spa", value: "Full Service" },
  { icon: Mountain, label: "Activities", value: "20+ Excursions" },
];

export default function MapleSignature() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const hero = heroSlides[heroIndex];

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Georgia', serif" }}>
      <header className="sticky top-12 z-50" style={{ backgroundColor: colors.black }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-4 text-xs" style={{ color: colors.sage }}>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3 h-3" />
                <span>831-555-0199</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3" />
                <span>Monterey, CA</span>
              </div>
            </div>
            <div className="text-center">
              <span className="text-xl tracking-[0.2em]" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>ESCAPE</span>
              <span className="block text-[8px] tracking-[0.4em] uppercase -mt-0.5" style={{ color: colors.sage }}>HOTEL & RESORT</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2" style={{ color: colors.sage }}>
                <a href="#" className="hover:text-white transition"><Facebook className="w-3.5 h-3.5" /></a>
                <a href="#" className="hover:text-white transition"><Instagram className="w-3.5 h-3.5" /></a>
                <a href="#" className="hover:text-white transition"><Twitter className="w-3.5 h-3.5" /></a>
              </div>
              <button className="px-4 py-1.5 text-[10px] tracking-[0.15em] uppercase transition" style={{ backgroundColor: colors.brown, color: colors.cream }}>
                Book Now
              </button>
            </div>
          </div>
        </div>
        <nav style={{ backgroundColor: colors.darkOlive }}>
          <div className="max-w-7xl mx-auto px-8 flex items-center justify-center gap-8 h-10 text-[11px] tracking-[0.15em] uppercase" style={{ color: colors.cream }}>
            {["Home", "About Us", "Rooms", "Dining", "Meetings", "Weddings", "Specials", "Explore", "Gallery"].map((item) => (
              <a key={item} href="#" className="hover:opacity-70 transition" style={item === "Home" ? { color: colors.cream, borderBottom: `1px solid ${colors.cream}`, paddingBottom: "2px" } : {}}>
                {item}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <section className="relative w-full h-[600px] overflow-hidden">
        <img src={hero.image} alt="Hotel hero" className="w-full h-full object-cover transition-all duration-700" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${colors.black}40, ${colors.black}70)` }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: colors.sage }}>{hero.subtitle}</p>
          <h1 className="text-5xl md:text-6xl font-light mb-4" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>
            {hero.title}
          </h1>
          <div className="w-20 h-px mb-4" style={{ backgroundColor: colors.brown }} />
          <p className="text-lg" style={{ color: colors.sage }}>{hero.description}</p>
        </div>
        <button onClick={() => setHeroIndex((heroIndex - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full transition hover:scale-110" style={{ backgroundColor: `${colors.black}50`, color: colors.cream }}>
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={() => setHeroIndex((heroIndex + 1) % heroSlides.length)} className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full transition hover:scale-110" style={{ backgroundColor: `${colors.black}50`, color: colors.cream }}>
          <ChevronRight className="w-5 h-5" />
        </button>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setHeroIndex(i)} className="w-2.5 h-2.5 rounded-full transition" style={{ backgroundColor: i === heroIndex ? colors.cream : `${colors.cream}50` }} />
          ))}
        </div>
      </section>

      <section className="relative -mt-16 z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="p-6 shadow-xl flex flex-wrap items-end gap-4" style={{ backgroundColor: colors.white }}>
            <div className="flex-1 min-w-[140px]">
              <label className="block text-[10px] uppercase tracking-[0.15em] mb-1.5" style={{ color: colors.darkOlive }}>Check In</label>
              <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: colors.sage }}>
                <Calendar className="w-4 h-4" style={{ color: colors.brown }} />
                <span className="text-sm" style={{ color: colors.black }}>March 20, 2026</span>
              </div>
            </div>
            <div className="flex-1 min-w-[140px]">
              <label className="block text-[10px] uppercase tracking-[0.15em] mb-1.5" style={{ color: colors.darkOlive }}>Check Out</label>
              <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: colors.sage }}>
                <Calendar className="w-4 h-4" style={{ color: colors.brown }} />
                <span className="text-sm" style={{ color: colors.black }}>March 24, 2026</span>
              </div>
            </div>
            <div className="flex-1 min-w-[100px]">
              <label className="block text-[10px] uppercase tracking-[0.15em] mb-1.5" style={{ color: colors.darkOlive }}>Guests</label>
              <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: colors.sage }}>
                <Users className="w-4 h-4" style={{ color: colors.brown }} />
                <span className="text-sm" style={{ color: colors.black }}>2 Adults</span>
              </div>
            </div>
            <div className="flex-1 min-w-[100px]">
              <label className="block text-[10px] uppercase tracking-[0.15em] mb-1.5" style={{ color: colors.darkOlive }}>Rooms</label>
              <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: colors.sage }}>
                <BedDouble className="w-4 h-4" style={{ color: colors.brown }} />
                <span className="text-sm" style={{ color: colors.black }}>1 Room</span>
              </div>
            </div>
            <button className="px-8 py-3 text-xs uppercase tracking-[0.2em] transition hover:opacity-90" style={{ backgroundColor: colors.brown, color: colors.cream }}>
              Book Your Stay
            </button>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.label} className="flex items-center gap-3 justify-center py-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${colors.sage}30` }}>
                  <h.icon className="w-5 h-5" style={{ color: colors.darkOlive }} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em]" style={{ color: colors.sage }}>{h.label}</p>
                  <p className="text-sm font-semibold" style={{ color: colors.black }}>{h.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.creamLight }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: colors.brown }}>Meet your next adventure</p>
          <h2 className="text-3xl md:text-4xl mb-6" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Coastal Escape Like No Other
          </h2>
          <div className="w-16 h-px mx-auto mb-6" style={{ backgroundColor: colors.brown }} />
          <p className="text-base leading-relaxed" style={{ color: colors.darkOlive }}>
            Perched along the stunning Monterey coastline, Escape Hotel & Resort is where the rhythm of the ocean meets
            the warmth of genuine hospitality. Whether you're seeking adventure or tranquility, our doors are open to a
            world of unforgettable experiences — from sunrise beach walks to sunset cocktails overlooking the Pacific.
          </p>
        </div>
        <div className="max-w-6xl mx-auto mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {adventures.map((a) => (
            <div key={a.title} className="group overflow-hidden" style={{ backgroundColor: colors.white }}>
              <div className="h-48 overflow-hidden">
                <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold mb-2" style={{ color: colors.black }}>{a.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: colors.darkOlive }}>{a.description}</p>
                <a href="#" className="inline-flex items-center gap-1 mt-3 text-xs uppercase tracking-[0.1em] transition hover:gap-2" style={{ color: colors.brown }}>
                  Learn More <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative py-14 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&h=800&fit=crop&q=80" alt="Featured offer" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${colors.black}DD, ${colors.darkOlive}BB)` }} />
        </div>
        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.sage }}>Featured Offer</p>
            <h2 className="text-3xl md:text-4xl mb-4" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>
              Special Summer Savings
            </h2>
            <div className="w-16 h-px mb-6" style={{ backgroundColor: colors.brown }} />
            <p className="text-base mb-6 leading-relaxed" style={{ color: colors.sage }}>
              Enjoy up to 25% off our best rates when you book your summer escape. Package includes complimentary breakfast
              for two, a sunset sailing excursion, and $100 spa credit. Available for stays through September 30, 2026.
            </p>
            <div className="flex items-center gap-6 mb-8">
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: colors.cream }}>25%</p>
                <p className="text-[10px] uppercase tracking-wider" style={{ color: colors.sage }}>Savings</p>
              </div>
              <div className="w-px h-10" style={{ backgroundColor: `${colors.sage}40` }} />
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: colors.cream }}>$100</p>
                <p className="text-[10px] uppercase tracking-wider" style={{ color: colors.sage }}>Spa Credit</p>
              </div>
              <div className="w-px h-10" style={{ backgroundColor: `${colors.sage}40` }} />
              <div className="text-center">
                <p className="text-2xl font-bold" style={{ color: colors.cream }}>2</p>
                <p className="text-[10px] uppercase tracking-wider" style={{ color: colors.sage }}>Free Breakfasts</p>
              </div>
            </div>
            <button className="px-8 py-3 text-xs uppercase tracking-[0.2em] transition hover:opacity-90" style={{ backgroundColor: colors.brown, color: colors.cream }}>
              View Offer
            </button>
          </div>
          <div className="flex-1 max-w-md">
            <div className="border-2 p-1" style={{ borderColor: `${colors.sage}40` }}>
              <img src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&h=400&fit=crop" alt="Summer offer" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.white }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.brown }}>Feel pampered</p>
            <h2 className="text-3xl md:text-4xl mb-4" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
              Rooms & Suites
            </h2>
            <div className="w-16 h-px mx-auto mb-4" style={{ backgroundColor: colors.brown }} />
            <p className="max-w-xl mx-auto text-sm" style={{ color: colors.darkOlive }}>
              Each room is a sanctuary of comfort, designed with natural materials and coastal-inspired palettes to bring the beauty of Monterey indoors.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room.name} className="group overflow-hidden border" style={{ borderColor: `${colors.sage}30` }}>
                <div className="h-56 overflow-hidden relative">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-wider" style={{ backgroundColor: colors.darkOlive, color: colors.cream }}>
                    {room.type}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg mb-2" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>{room.name}</h3>
                  <p className="text-sm mb-4" style={{ color: colors.brown }}>{room.price}</p>
                  <button className="w-full py-2.5 border text-xs uppercase tracking-[0.15em] transition hover:opacity-80" style={{ borderColor: colors.darkOlive, color: colors.darkOlive, backgroundColor: "transparent" }}>
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="#" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] transition hover:gap-3" style={{ color: colors.brown }}>
              View All Rooms & Suites <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.black }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.sage }}>Make memories with</p>
            <h2 className="text-3xl md:text-4xl" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>
              Escape Events
            </h2>
            <div className="w-16 h-px mx-auto mt-4" style={{ backgroundColor: colors.brown }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative h-80 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=500&fit=crop" alt="Weddings" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${colors.black}CC, transparent)` }} />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4" style={{ color: colors.sage }} />
                  <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: colors.sage }}>Celebrations</p>
                </div>
                <h3 className="text-2xl mb-2" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>Weddings</h3>
                <p className="text-sm mb-4" style={{ color: colors.sage }}>Say "I do" with the Pacific as your backdrop. Our wedding team crafts every detail.</p>
                <a href="#" className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.1em] transition hover:gap-2" style={{ color: colors.cream }}>
                  Plan Your Wedding <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
            <div className="group relative h-80 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=500&fit=crop" alt="Meetings" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${colors.black}CC, transparent)` }} />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4" style={{ color: colors.sage }} />
                  <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: colors.sage }}>Corporate</p>
                </div>
                <h3 className="text-2xl mb-2" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>Meetings & Conferences</h3>
                <p className="text-sm mb-4" style={{ color: colors.sage }}>Inspire your team with ocean-view meeting spaces and state-of-the-art facilities.</p>
                <a href="#" className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.1em] transition hover:gap-2" style={{ color: colors.cream }}>
                  Explore Venues <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.creamLight }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.brown }}>Satisfy your appetite</p>
            <h2 className="text-3xl md:text-4xl mb-4" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
              Dining & Drinks
            </h2>
            <div className="w-16 h-px mx-auto" style={{ backgroundColor: colors.brown }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {diningOptions.map((d) => (
              <div key={d.name} className="group" style={{ backgroundColor: colors.white }}>
                <div className="h-48 overflow-hidden">
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg mb-1" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>{d.name}</h3>
                  <p className="text-xs uppercase tracking-wider mb-2" style={{ color: colors.brown }}>{d.cuisine}</p>
                  <div className="flex items-center gap-1.5 text-sm" style={{ color: colors.sage }}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{d.hours}</span>
                  </div>
                  <a href="#" className="inline-flex items-center gap-1 mt-4 text-xs uppercase tracking-[0.1em] transition hover:gap-2" style={{ color: colors.brown }}>
                    View Menu <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 px-4" style={{ backgroundColor: colors.white }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.brown }}>Take a peek inside</p>
            <h2 className="text-2xl md:text-3xl" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
              @escapehotel
            </h2>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {galleryImages.map((img, i) => (
              <div key={i} className="aspect-square overflow-hidden group relative cursor-pointer">
                <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition" style={{ backgroundColor: `${colors.black}50` }}>
                  <Instagram className="w-6 h-6" style={{ color: colors.cream }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.darkOlive }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.sage }}>Get to know</p>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>
                Monterey
              </h2>
              <div className="w-16 h-px mb-6" style={{ backgroundColor: colors.brown }} />
              <p className="text-base leading-relaxed mb-6" style={{ color: colors.sage }}>
                Discover the magic of Monterey — a coastal gem where nature, culture, and culinary excellence converge.
                From the world-famous Monterey Bay Aquarium to Cannery Row's charming shops and galleries, there's
                always something to explore.
              </p>
              <div className="space-y-3">
                {["Monterey Bay Aquarium", "Cannery Row", "17-Mile Drive", "Big Sur"].map((place) => (
                  <div key={place} className="flex items-center gap-3">
                    <MapPin className="w-4 h-4" style={{ color: colors.brown }} />
                    <span className="text-sm" style={{ color: colors.cream }}>{place}</span>
                  </div>
                ))}
              </div>
              <a href="#" className="inline-flex items-center gap-2 mt-8 text-xs uppercase tracking-[0.15em] px-6 py-2.5 transition hover:opacity-80" style={{ border: `1px solid ${colors.sage}`, color: colors.cream }}>
                Explore the Area <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="flex-1">
              <div className="h-80 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1502657877623-f66bf489d236?w=700&h=500&fit=crop" alt="Monterey coastline" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.creamLight }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.brown }}>Upcoming</p>
            <h2 className="text-3xl md:text-4xl mb-4" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
              Events
            </h2>
            <div className="w-16 h-px mx-auto" style={{ backgroundColor: colors.brown }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((e) => (
              <div key={e.title} className="p-6 border-l-4 transition hover:shadow-md" style={{ backgroundColor: colors.white, borderColor: colors.brown }}>
                <div className="flex items-start gap-4">
                  <div className="text-center min-w-[50px]">
                    <p className="text-xl font-bold" style={{ color: colors.brown }}>{e.date.split(" ")[1]}</p>
                    <p className="text-[10px] uppercase tracking-wider" style={{ color: colors.sage }}>{e.date.split(" ")[0]}</p>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-1" style={{ color: colors.black }}>{e.title}</h3>
                    <div className="flex items-center gap-3 text-xs" style={{ color: colors.sage }}>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{e.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{e.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="#" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] transition hover:gap-3" style={{ color: colors.brown }}>
              View All Events <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.white }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.brown }}>You've got questions</p>
            <h2 className="text-3xl md:text-4xl mb-4" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
              We've Got the Answers
            </h2>
            <div className="w-16 h-px mx-auto" style={{ backgroundColor: colors.brown }} />
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border" style={{ borderColor: `${colors.sage}40` }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-base" style={{ color: colors.black }}>{faq.question}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-4 h-4 flex-shrink-0" style={{ color: colors.brown }} />
                  ) : (
                    <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: colors.brown }} />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <p className="text-sm leading-relaxed" style={{ color: colors.darkOlive }}>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.creamLight }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.brown }}>What our guests say</p>
            <h2 className="text-3xl md:text-4xl" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
              Guest Testimonials
            </h2>
            <div className="w-16 h-px mx-auto mt-4" style={{ backgroundColor: colors.brown }} />
          </div>
          <div className="relative">
            <div className="text-center px-8">
              <Quote className="w-8 h-8 mx-auto mb-4 opacity-30" style={{ color: colors.brown }} />
              <p className="text-lg italic leading-relaxed mb-6" style={{ color: colors.darkOlive }}>
                "{testimonials[testimonialIndex].text}"
              </p>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(testimonials[testimonialIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" style={{ color: colors.brown }} />
                ))}
              </div>
              <p className="text-sm font-semibold" style={{ color: colors.black }}>{testimonials[testimonialIndex].name}</p>
              <p className="text-xs" style={{ color: colors.sage }}>{testimonials[testimonialIndex].location}</p>
            </div>
            <div className="flex items-center justify-center gap-3 mt-8">
              <button onClick={() => setTestimonialIndex((testimonialIndex - 1 + testimonials.length) % testimonials.length)} className="w-8 h-8 flex items-center justify-center rounded-full border transition hover:opacity-70" style={{ borderColor: colors.sage, color: colors.darkOlive }}>
                <ChevronLeft className="w-4 h-4" />
              </button>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setTestimonialIndex(i)} className="w-2 h-2 rounded-full transition" style={{ backgroundColor: i === testimonialIndex ? colors.brown : `${colors.sage}60` }} />
              ))}
              <button onClick={() => setTestimonialIndex((testimonialIndex + 1) % testimonials.length)} className="w-8 h-8 flex items-center justify-center rounded-full border transition hover:opacity-70" style={{ borderColor: colors.sage, color: colors.darkOlive }}>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4" style={{ backgroundColor: colors.white }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] mb-3" style={{ color: colors.brown }}>From the journal</p>
            <h2 className="text-3xl md:text-4xl mb-4" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
              Latest Blogs
            </h2>
            <div className="w-16 h-px mx-auto" style={{ backgroundColor: colors.brown }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <div key={blog.title} className="group">
                <div className="h-48 overflow-hidden mb-4">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="text-[10px] uppercase tracking-[0.15em] mb-2" style={{ color: colors.brown }}>{blog.category} · {blog.date}</p>
                <h3 className="text-base mb-2 group-hover:opacity-70 transition" style={{ color: colors.black, fontFamily: "'Playfair Display', Georgia, serif" }}>
                  {blog.title}
                </h3>
                <a href="#" className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.1em] transition hover:gap-2" style={{ color: colors.brown }}>
                  Read More <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 px-4" style={{ backgroundColor: colors.darkOlive }}>
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl mb-3" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>
            Stay Connected
          </h2>
          <p className="text-sm mb-6" style={{ color: colors.sage }}>
            Subscribe to our newsletter for exclusive offers, event updates, and insider tips.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 text-sm outline-none"
              style={{ backgroundColor: `${colors.black}40`, color: colors.cream, border: `1px solid ${colors.sage}40` }}
            />
            <button className="px-6 py-3 text-xs uppercase tracking-[0.15em] transition hover:opacity-90" style={{ backgroundColor: colors.brown, color: colors.cream }}>
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <footer style={{ backgroundColor: colors.black }}>
        <div className="max-w-6xl mx-auto px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div>
              <span className="text-xl tracking-[0.2em]" style={{ color: colors.cream, fontFamily: "'Playfair Display', Georgia, serif" }}>ESCAPE</span>
              <span className="block text-[8px] tracking-[0.4em] uppercase mb-4" style={{ color: colors.sage }}>HOTEL & RESORT</span>
              <div className="space-y-2 text-sm" style={{ color: colors.sage }}>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  <span>1234 Ocean Drive<br />Monterey, CA 93940</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>831-555-0199</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>info@escapehotel.com</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: colors.cream }}>Quick Links</h4>
              <div className="space-y-2">
                {["About Us", "Rooms & Suites", "Dining", "Spa & Wellness", "Gallery"].map((link) => (
                  <a key={link} href="#" className="block text-sm transition hover:opacity-70" style={{ color: colors.sage }}>{link}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: colors.cream }}>Experiences</h4>
              <div className="space-y-2">
                {["Weddings", "Meetings", "Golf", "Local Attractions", "Events"].map((link) => (
                  <a key={link} href="#" className="block text-sm transition hover:opacity-70" style={{ color: colors.sage }}>{link}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: colors.cream }}>Follow Us</h4>
              <div className="flex gap-3 mb-6">
                <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full transition hover:opacity-70" style={{ backgroundColor: `${colors.sage}20`, color: colors.sage }}>
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full transition hover:opacity-70" style={{ backgroundColor: `${colors.sage}20`, color: colors.sage }}>
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full transition hover:opacity-70" style={{ backgroundColor: `${colors.sage}20`, color: colors.sage }}>
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
              <p className="text-xs" style={{ color: colors.sage }}>
                Share your experience<br />#EscapeMonterey
              </p>
            </div>
          </div>
          <div className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs" style={{ borderTop: `1px solid ${colors.darkOlive}`, color: colors.sage }}>
            <p>&copy; 2026 Escape Hotel & Resort. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-70 transition">Privacy Policy</a>
              <a href="#" className="hover:opacity-70 transition">Terms of Service</a>
              <a href="#" className="hover:opacity-70 transition">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}