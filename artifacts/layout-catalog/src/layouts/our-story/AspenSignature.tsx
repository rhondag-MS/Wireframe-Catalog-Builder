import { Phone, ArrowRight, Quote } from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "Where It All Began",
    body: "In 1985, a young couple with a passion for hospitality opened the doors of a modest 24-room inn on a quiet street in San Jose. Their vision was simple: create a place where every guest feels like family. That dream became the foundation of everything we are today.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "02",
    title: "Growing with Purpose",
    body: "Through the decades, we grew — not just in rooms and amenities, but in heart. Each expansion was guided by the same principle: never sacrifice warmth for scale. Our 2005 renovation brought modern luxury while preserving the intimate character our guests had come to love.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "03",
    title: "A Legacy of Care",
    body: "Today, as a AAA Four Diamond property, we continue to write new chapters. Our staff — many of whom have been with us for over a decade — carry forward the belief that hospitality is an art, and every guest interaction is an opportunity to create something beautiful.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop&q=80",
  },
];

const milestones = [
  { year: "1985", event: "Hotel Escape opens as a 24-room boutique inn" },
  { year: "1992", event: "First major renovation adds spa and restaurant" },
  { year: "2001", event: "Awarded AAA Three Diamond status" },
  { year: "2005", event: "Complete property renovation and expansion to 150 rooms" },
  { year: "2012", event: "Cedar Restaurant earns its first culinary award" },
  { year: "2018", event: "Upgraded to AAA Four Diamond property" },
  { year: "2023", event: "Named to Condé Nast Top Hotels list" },
  { year: "2025", event: "TripAdvisor Travelers' Choice award recipient" },
];

const values = [
  { title: "Warmth", description: "Every interaction begins with genuine care. We treat guests not as visitors, but as part of our extended family." },
  { title: "Craft", description: "From our hand-selected linens to our locally sourced menus, we believe the details make the difference." },
  { title: "Community", description: "We are deeply rooted in San Jose. Our partnerships with local artisans, farmers, and artists enrich every stay." },
  { title: "Sustainability", description: "Responsible hospitality means caring for both our guests and our planet. Every decision considers tomorrow." },
];

export default function AspenSignature() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <header className="bg-white sticky top-12 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="text-[#2C2418]">
            <span className="block text-[9px] tracking-[0.2em] text-[#C64A2C] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
            <span className="text-2xl tracking-wide uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Esc<span className="text-lg">A</span>pe
            </span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            <nav className="flex items-center gap-7 text-[12px] text-gray-600">
              {["Our Hotel", "Rooms", "Specials", "Meetings", "Weddings", "Explore Nearby", "Gallery"].map((item) => (
                <a key={item} href="#" className="hover:text-gray-900 transition">{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 text-gray-600">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">888-666-1234</span>
            </div>
          </div>
        </div>
      </header>

      <section className="py-12 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">Since 1985</p>
          <h1 className="text-5xl md:text-7xl text-[#2C2418] mb-6 leading-[1.1]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Our Story Is<br />Your Story
          </h1>
          <div className="flex items-center gap-4 justify-center mb-5">
            <div className="w-12 h-px bg-[#8B7355]" />
            <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase">Est. 1985</span>
            <div className="w-12 h-px bg-[#8B7355]" />
          </div>
          <p className="text-[#8B7355] text-lg max-w-xl mx-auto leading-relaxed italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            "A hotel isn't just a building. It's the stories that happen within its walls."
          </p>
        </div>
      </section>

      <section className="px-8">
        <div className="max-w-7xl mx-auto">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&h=600&fit=crop&q=80" alt="Hotel exterior" className="w-full h-[50vh] object-cover" />
        </div>
      </section>

      {chapters.map((ch, i) => (
        <section key={ch.number} className="py-10 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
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

      <div className="h-8 bg-gradient-to-b from-[#FAF7F2] to-[#E8F0ED]" />

      <section className="py-10 px-8 bg-[#E8F0ED]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">What Drives Us</p>
            <h2 className="text-3xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Our Values</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="text-lg font-bold text-[#2C2418] mb-4 tracking-wider uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{v.title}</h3>
                <p className="text-sm text-[#5A6B5A] leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#E8F0ED] to-[#FAF7F2]" />

      <section className="py-10 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Quote className="w-10 h-10 text-[#E8E0D4] mx-auto mb-6" />
            <h2 className="text-3xl text-[#2C2418] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Our Journey</h2>
          </div>
          <div className="space-y-0">
            {milestones.map((m) => (
              <div key={m.year} className="flex items-start gap-8 py-5 border-b border-[#E8E0D4]">
                <span className="text-2xl font-bold text-[#E8E0D4] w-20 flex-shrink-0" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{m.year}</span>
                <p className="text-[#8B7355] text-lg pt-1">{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#FAF7F2] to-[#E8F0ED]" />

      <section className="py-10 px-8 bg-[#E8F0ED]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">The People Behind the Experience</p>
            <h2 className="text-3xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Our Leadership</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { name: "James Mitchell", role: "General Manager", bio: "25 years in luxury hospitality. James leads with a guest-first philosophy that permeates every aspect of the property." },
              { name: "Sarah Chen", role: "Director of Operations", bio: "Former Four Seasons executive. Sarah ensures seamless guest experiences from check-in to checkout." },
              { name: "David Okafor", role: "Executive Chef", bio: "Culinary artist with Michelin-starred background. David crafts unforgettable farm-to-table dining experiences." },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-24 h-24 bg-[#E8E0D4] rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl text-[#8B7355]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{member.name[0]}</span>
                </div>
                <h3 className="text-lg font-bold text-[#2C2418] mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{member.name}</h3>
                <p className="text-xs text-[#8B7355] tracking-[0.2em] uppercase mb-3">{member.role}</p>
                <p className="text-sm text-[#5A6B5A] leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#E8F0ED] to-[#E8F0ED]" />

      <section className="py-10 px-8 bg-[#E8F0ED]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700&h=500&fit=crop" alt="Hotel team" className="w-full h-[350px] object-cover" />
          <div>
            <span className="text-6xl font-bold text-[#C5D5C5]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>04</span>
            <h2 className="text-3xl text-[#2C2418] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Looking Forward</h2>
            <p className="text-[#5A6B5A] leading-relaxed mb-6">
              As we look to the future, our commitment remains unchanged: to be the place where
              travelers find warmth, connection, and unforgettable memories. New chapters await,
              and we invite you to be part of the story.
            </p>
            <a href="#" className="inline-block bg-[#E8A0A0] text-[#2C2418] border border-[#E8A0A0] px-8 py-3 text-[12px] tracking-[0.2em] uppercase hover:bg-[#d9898a] transition">
              Book Your Stay
            </a>
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#E8F0ED] to-[#FAF7F2]" />

      <footer className="bg-[#E8A0A0] pt-14 pb-0">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="mb-6">
                <span className="block text-[9px] tracking-[0.2em] text-[#4A3728] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
                <span className="text-3xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
              </div>
              <p className="text-sm text-[#4A3728] leading-relaxed mb-4">
                322 Street Name, City, State 12345<br />
                Reservations: 123-456-789<br />
                Email: example@email.com
              </p>
              <div className="flex gap-4 text-[#4A3728] text-sm">
                <a href="#" className="hover:text-[#2C2418] transition">f</a>
                <a href="#" className="hover:text-[#2C2418] transition">X</a>
                <a href="#" className="hover:text-[#2C2418] transition">
                  <svg className="w-4 h-4 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </a>
                <a href="#" className="hover:text-[#2C2418] transition">P</a>
                <a href="#" className="hover:text-[#2C2418] transition">
                  <svg className="w-4 h-4 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 3.993L9 16z" /></svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl italic text-[#2C2418] mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 bg-white/30 border border-[#4A3728]/30 text-[#2C2418] text-sm py-2.5 px-3 placeholder:text-[#4A3728]/60 outline-none focus:border-[#4A3728]/60" />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-white/30 border border-[#4A3728]/30 text-[#2C2418] text-sm py-2.5 px-3 placeholder:text-[#4A3728]/60 outline-none focus:border-[#4A3728]/60" />
              </div>
              <div className="flex flex-col gap-2 text-[11px] text-[#4A3728] mb-4">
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
                <button className="bg-[#2C2418] text-white px-6 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#3D2E1E] transition">
                  Submit
                </button>
                <a href="#" className="text-[11px] text-[#4A3728] flex items-center gap-1 hover:text-[#2C2418] transition">
                  Get Notifications 🔔
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-[#4A3728]/20">
          <div className="max-w-5xl mx-auto px-8 py-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-[#4A3728] tracking-wider uppercase">
            {["Contact", "Press", "Blog", "FAQs", "Event Calendar", "Privacy Policy", "Accessibility", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-[#2C2418] transition">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}