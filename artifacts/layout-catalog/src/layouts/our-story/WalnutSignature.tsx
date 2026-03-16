import { Phone, ArrowRight, Bell } from "lucide-react";

const milestones = [
  { year: "1985", event: "Hotel Escape opens as a 24-room boutique inn in the heart of the city." },
  { year: "1992", event: "First major expansion adds spa facilities and the acclaimed Cedar Restaurant." },
  { year: "2001", event: "Awarded AAA Three Diamond status for consistent service excellence." },
  { year: "2005", event: "Complete property renovation and expansion to 150 luxury rooms and suites." },
  { year: "2012", event: "Cedar Restaurant earns its first culinary distinction for locally sourced cuisine." },
  { year: "2018", event: "Earned AAA Four Diamond designation — a testament to our team's dedication." },
  { year: "2023", event: "Named to Condé Nast Top Hotels and World Luxury Hotel Award list." },
  { year: "2025", event: "TripAdvisor Travelers' Choice — continuing to set new standards." },
];

const storyHighlights = [
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop&q=80",
    title: "The Beginning",
    description: "In 1985, two passionate hoteliers opened a small inn with a radical idea: luxury hospitality should feel as warm and personal as staying with family.",
  },
  {
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop&q=80",
    title: "The Evolution",
    description: "Every renovation, every expansion was guided by the same principle: never sacrifice warmth for scale. Modern luxury, intimate character.",
  },
];

const values = [
  { title: "Warmth", description: "Every interaction begins with genuine care. Guests are family, not room numbers." },
  { title: "Craft", description: "Hand-selected linens, locally sourced menus, curated experiences — the details matter." },
  { title: "Community", description: "Deep roots in our city. Local artisans, farmers, and artists enrich every stay." },
  { title: "Sustainability", description: "Caring for guests means caring for the planet. Every decision considers tomorrow." },
  { title: "Excellence", description: "Four Diamond standards aren't a goal — they're our baseline. We aim higher, always." },
  { title: "Innovation", description: "Honoring tradition while embracing thoughtful progress that enhances the guest experience." },
];

const teamMembers = [
  { name: "James Mitchell", role: "General Manager", years: "25 years in luxury hospitality" },
  { name: "Sarah Chen", role: "Director of Operations", years: "Former Four Seasons executive" },
  { name: "David Okafor", role: "Executive Chef", years: "Michelin-starred background" },
];

export default function WalnutSignature() {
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
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop&q=80" alt="Hotel exterior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-amber-300 text-sm tracking-[0.3em] uppercase mb-3">SINCE 1985</p>
          <h2 className="text-white text-3xl md:text-5xl font-light tracking-wide uppercase">OUR STORY</h2>
        </div>
      </section>

      <section className="bg-[#F5F2ED] pt-12 pb-8 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-6 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Four Decades of Genuine Hospitality
            </h2>
            <div className="w-12 h-0.5 bg-black mx-auto mb-8" />
            <p className="text-gray-500 leading-relaxed text-lg max-w-2xl mx-auto">
              What began as a modest 24-room inn has grown into one of the city's most celebrated
              luxury properties. Through every evolution, one thing has remained constant: our belief
              that true hospitality comes from the heart.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="grid md:grid-cols-2 gap-16 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#3B4A2C]/20" />
            {storyHighlights.map((item) => (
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
          <h2 className="text-2xl text-gray-900 text-center mb-12 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Our Values
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-10">
            {values.map((v) => (
              <div key={v.title} className="text-center">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">{v.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 px-8 bg-[#3B4A2C] text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl text-center mb-12 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Our Journey
          </h2>
          <div className="space-y-0">
            {milestones.map((m) => (
              <div key={m.year} className="flex items-start gap-8 py-5 border-b border-white/10">
                <span className="text-xl font-bold text-amber-400 w-16 flex-shrink-0">{m.year}</span>
                <p className="text-white/70">{m.event}</p>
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
              <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop&q=80" alt="Hotel today" className="w-full h-[500px] object-cover" />
            </div>
            <div className="bg-[#F5F2ED] p-12 lg:p-16 flex items-center">
              <div>
                <h3 className="text-2xl text-gray-900 mb-4 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Looking Forward</h3>
                <div className="w-8 h-0.5 bg-black mb-6" />
                <p className="text-gray-500 leading-relaxed mb-6">
                  As we look to the future, we're investing in sustainability, expanding wellness
                  offerings, and deepening our roots in the local community. The story continues —
                  and we'd love for you to be part of it.
                </p>
                <a href="#" className="text-xs text-gray-900 uppercase tracking-wider inline-flex items-center gap-1 hover:gap-2 transition-all font-medium">
                  Plan Your Stay <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <h2 className="text-2xl text-gray-900 text-center mb-10 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Our Leadership
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-24 h-24 bg-[#3B4A2C]/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl text-[#3B4A2C]/40" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{member.name[0]}</span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">{member.name}</h3>
                <p className="text-xs text-[#3B4A2C] mt-1">{member.role}</p>
                <p className="text-xs text-gray-500 mt-2">{member.years}</p>
              </div>
            ))}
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
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-3.5 h-3.5" /> I Have Read And Agree To The Privacy Policy</label>
                <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-3.5 h-3.5" /> Yes, I Would Like To Receive Emails With Exclusive Specials And Offers.</label>
              </div>
              <div className="flex items-center justify-between">
                <button className="bg-[#C64A2C] text-white px-6 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#B5432A] transition">Submit</button>
                <a href="#" className="text-[11px] text-white/70 flex items-center gap-1 hover:text-white transition">Get Notifications <Bell className="w-3.5 h-3.5" /></a>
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