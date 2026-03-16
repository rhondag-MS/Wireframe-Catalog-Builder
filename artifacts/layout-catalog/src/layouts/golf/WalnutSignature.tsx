import { Phone, ArrowRight, Bell } from "lucide-react";

const courseStats = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yardage", value: "7,200" },
  { label: "Slope", value: "138" },
  { label: "Rating", value: "74.5" },
  { label: "Architect", value: "R.T. Jones II" },
];

const highlights = [
  {
    image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=600&fit=crop&q=80",
    title: "The Championship Course",
    description: "7,200 yards of strategic perfection designed by Robert Trent Jones II. Rolling fairways, sculpted bunkers, and water features on 12 holes create a round that challenges and rewards in equal measure.",
  },
  {
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=600&fit=crop&q=80",
    title: "Expert Instruction",
    description: "PGA-certified professionals offering personalized coaching for every skill level. Private lessons, group clinics, junior programs, and multi-day golf schools available year-round.",
  },
];

const packages = [
  { name: "Twilight Round", price: "$89", detail: "18 holes after 3pm with cart and range balls included." },
  { name: "Stay & Play", price: "$249", detail: "One night accommodation plus 18 holes with cart. Breakfast included." },
  { name: "Golf Getaway", price: "$599", detail: "Two nights, two rounds, daily breakfast, and a 60-minute private lesson." },
];

const amenities = [
  { title: "Pro Shop", description: "Latest equipment, apparel, and expert club fitting." },
  { title: "Practice Range", description: "Full driving range, short game area, putting green." },
  { title: "Locker Rooms", description: "Premium facilities with showers and complimentary amenities." },
  { title: "The Greenside Grille", description: "Farm-to-table dining with panoramic course views." },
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
        <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1600&h=900&fit=crop&q=80" alt="Golf course" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-amber-300 text-sm tracking-[0.3em] uppercase mb-3">CHAMPIONSHIP GOLF</p>
          <h2 className="text-white text-3xl md:text-5xl font-light tracking-wide uppercase">THE GOLF EXPERIENCE</h2>
        </div>
      </section>

      <section className="bg-[#F5F2ED] pt-12 pb-8 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-6 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              A Course Worth the Journey
            </h2>
            <div className="w-12 h-0.5 bg-black mx-auto mb-8" />
            <p className="text-gray-500 leading-relaxed text-lg max-w-2xl mx-auto">
              Our championship 18-hole course stretches across 7,200 yards of sculpted terrain.
              From elevated tees to water-guarded greens, every hole offers strategic challenge
              and breathtaking natural beauty.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-8 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="flex items-center justify-between">
            {courseStats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-12 bg-[#3B4A2C]/15" />}
                <div className="text-center">
                  <p className="text-3xl text-[#3B4A2C]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{s.value}</p>
                  <p className="text-[10px] text-gray-500 tracking-[0.25em] uppercase mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b border-[#3B4A2C]/15 bg-[#F5F2ED]">
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 0 ? "text-[#3B4A2C] border-b-2 border-[#3B4A2C]" : "text-gray-400 hover:text-[#3B4A2C]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="grid md:grid-cols-2 gap-16 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#3B4A2C]/20" />
            {highlights.map((item) => (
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

      <section className="py-14 px-8 bg-[#3B4A2C] text-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl text-center mb-10 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Golf Packages
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.name} className="border border-white/20 p-8">
                <h3 className="text-lg font-bold text-white mb-2">{pkg.name}</h3>
                <p className="text-2xl text-amber-400 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{pkg.price}</p>
                <p className="text-white/60 text-sm leading-relaxed mb-6">{pkg.detail}</p>
                <a href="#" className="text-xs text-white uppercase tracking-wider inline-flex items-center gap-1 hover:gap-2 transition-all font-medium border-b border-white/40 pb-1">
                  Reserve Now <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <h2 className="text-2xl text-gray-900 text-center mb-10 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Amenities
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {amenities.map((a) => (
              <div key={a.title} className="text-center">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">{a.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{a.description}</p>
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
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&q=80" alt="The 19th Hole" className="w-full h-[400px] object-cover" />
            </div>
            <div className="bg-[#F5F2ED] p-12 lg:p-16 flex items-center">
              <div>
                <h3 className="text-2xl text-gray-900 mb-4 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The 19th Hole</h3>
                <div className="w-8 h-0.5 bg-black mb-6" />
                <p className="text-gray-500 leading-relaxed mb-6">
                  After your round, unwind at The Greenside Grille. Panoramic course views,
                  farm-to-table cuisine, craft cocktails — it's where great rounds become
                  great stories.
                </p>
                <a href="#" className="text-xs text-gray-900 uppercase tracking-wider inline-flex items-center gap-1 hover:gap-2 transition-all font-medium">
                  Book a Tee Time <ArrowRight className="w-3 h-3" />
                </a>
              </div>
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
                {["f", "X", "ig", "yt"].map((s) => (
                  <a key={s} href="#" className="hover:text-white transition">{s}</a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl text-white mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 bg-transparent border border-white/30 text-white text-sm py-2.5 px-3 placeholder:text-white/50 outline-none" />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-transparent border border-white/30 text-white text-sm py-2.5 px-3 placeholder:text-white/50 outline-none" />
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