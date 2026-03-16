import { ArrowDown, Menu, Phone, ArrowRight } from "lucide-react";

const courseDetails = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yardage", value: "7,200" },
  { label: "Slope", value: "138" },
  { label: "Rating", value: "74.5" },
];

const golfImages = [
  { image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=1000&fit=crop&q=80", title: "The Course", span: "row-span-2" },
  { image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=500&fit=crop", title: "Instruction" },
  { image: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=500&fit=crop&q=80", title: "Pro Shop" },
  { image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=1000&fit=crop&q=80", title: "The 19th Hole", span: "row-span-2" },
  { image: "https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=500&fit=crop&q=80", title: "Practice Range" },
  { image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=500&fit=crop&q=80", title: "Clubhouse" },
];

const packages = [
  { name: "Twilight Round", price: "$89", description: "18 holes after 3pm with cart. Range balls and locker room access included." },
  { name: "Stay & Play", price: "$249", description: "One night in a deluxe room plus 18 holes with cart. Breakfast for two." },
  { name: "Golf Getaway", price: "$599", description: "Two nights, two rounds, daily breakfast, and a 60-minute private lesson." },
];

export default function MahoganySignature() {
  return (
    <div className="min-h-screen bg-[#FAF5ED]">
      <header className="fixed top-12 left-0 right-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Menu className="w-5 h-5 text-gray-700 cursor-pointer" />
            {["ROOMS", "SPECIALS", "GALLERY"].map((item) => (
              <a key={item} href="#" className="text-[13px] text-gray-700 tracking-wider hover:text-gray-900 transition">{item}</a>
            ))}
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <span className="block text-[9px] tracking-[0.25em] text-gray-500 uppercase">Hotel</span>
            <span className="text-2xl tracking-wide text-gray-800" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5 text-gray-600">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">123-456-7890</span>
            </div>
            <button className="bg-[#2D3B2D] text-white px-5 py-2 text-[12px] font-semibold tracking-wider uppercase hover:bg-[#243024] transition">
              Book Now
            </button>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-[#C4A86C] to-transparent" />
      </header>

      <section className="h-screen relative flex items-end">
        <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1600&h=900&fit=crop&q=80" alt="Golf course" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 pb-20 w-full">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6 text-white">
            Championship<br />
            <span className="text-white/40">Golf</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md mb-8">18 holes of pure challenge and natural beauty.</p>
          <div className="flex items-center gap-2 text-white/40 animate-bounce">
            <ArrowDown className="w-5 h-5" />
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Course Without Equal
          </h2>
          <p className="text-[#5A6B5A] text-lg max-w-3xl mx-auto leading-relaxed mb-10">
            Designed by Robert Trent Jones II, our championship layout stretches across 7,200 yards
            of sculpted terrain. From elevated tees overlooking valleys to greens guarded by
            crystalline water features, every hole is a masterpiece of strategic design.
          </p>
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            {courseDetails.map((d, i) => (
              <div key={d.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-12 bg-[#C4A86C]/30" />}
                <div className="text-center">
                  <p className="text-3xl text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{d.value}</p>
                  <p className="text-[10px] text-[#5A6B5A] tracking-[0.25em] uppercase mt-1">{d.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b border-[#C4A86C]/20 bg-[#FAF5ED]">
        <div className="max-w-5xl mx-auto px-8 flex items-center justify-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 0 ? "text-[#2D3B2D] border-b-2 border-[#C4A86C]" : "text-[#5A6B5A] hover:text-[#2D3B2D]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="px-4 pb-8 bg-[#2D3B2D] py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The Experience</h2>
          <div className="grid grid-cols-3 gap-3 auto-rows-[250px]">
            {golfImages.map((item) => (
              <div key={item.title} className={`relative overflow-hidden group cursor-pointer border border-[#C4A86C]/30 ${item.span || ""}`}>
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white text-lg font-bold">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 px-8">
        <img src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1600&h=600&fit=crop&q=80" alt="Golfer" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#2D3B2D]/85" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-white text-center" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Golf Packages</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.name} className="border border-[#C4A86C]/40 p-8 bg-black/20 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                <p className="text-3xl font-bold text-[#C4A86C] mb-4">{pkg.price}</p>
                <p className="text-white/60 text-sm leading-relaxed mb-6">{pkg.description}</p>
                <a href="#" className="inline-flex items-center gap-2 text-[#C4A86C] text-sm tracking-wider uppercase hover:text-white transition">
                  Reserve <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="border border-[#C4A86C]/30 p-2">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&h=500&fit=crop" alt="The 19th Hole" className="w-full h-[380px] object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4 text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The 19th Hole</h2>
            <p className="text-[#5A6B5A] leading-relaxed mb-6">
              After your round, unwind at The Greenside Grille. Our farm-to-table restaurant
              offers panoramic views of the 18th green, craft cocktails, and a menu that
              celebrates local ingredients. It's the perfect place to relive the day's highlights.
            </p>
            <a href="#" className="inline-block bg-[#2D3B2D] text-white px-6 py-3 text-[12px] font-semibold tracking-wider uppercase hover:bg-[#243024] transition">
              Book a Tee Time
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#2D3B2D] py-12 px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-10">
          <div className="md:w-1/3">
            <p className="text-white/90 text-xl italic leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Be The First To Know About Our Special Offers
            </p>
          </div>
          <div className="md:w-2/3">
            <div className="flex gap-3 mb-4">
              <input type="text" placeholder="Name" className="flex-1 bg-transparent border-b border-white/30 text-white/80 text-sm py-2 px-1 placeholder:text-white/30 outline-none" />
              <input type="email" placeholder="Email Address" className="flex-1 bg-transparent border-b border-white/30 text-white/80 text-sm py-2 px-1 placeholder:text-white/30 outline-none" />
              <button className="border border-white/60 text-white text-[11px] tracking-wider uppercase px-6 py-2 hover:bg-white/10 transition">Subscribe</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#2D3B2D] pt-12 pb-6 px-8 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[1fr_1.2fr_1.2fr_0.8fr] gap-10 mb-12">
            <div>
              <span className="block text-[9px] tracking-[0.25em] text-white/50 uppercase">Hotel</span>
              <span className="text-3xl text-white/90" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Contacts</h4>
              <p className="text-sm text-white/50 leading-relaxed">310 W. 40th Street, New York, NY, 10018<br /><br />Direct: 646-609-5122<br />Toll Free: 888-664-2549</p>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Quick Links</h4>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-white/50">
                {["Rooms", "Contact Us", "Specials", "Blog", "Dining", "FAQs"].map((l) => (
                  <a key={l} href="#" className="hover:text-white transition">{l}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Social</h4>
              <div className="flex gap-4 text-white/50">
                {["f", "X", "ig", "yt"].map((s) => (
                  <a key={s} href="#" className="hover:text-white transition text-sm">{s}</a>
                ))}
              </div>
            </div>
          </div>
          <div className="h-px bg-white/10 mb-6" />
          <div className="flex items-center justify-between text-[11px] text-white/30">
            <p>&copy; 2025 Hotel Escape, All Rights Reserved.</p>
            <div className="flex gap-6">
              {["Accessibility", "Privacy Policy", "Sitemap"].map((l) => (
                <a key={l} href="#" className="hover:text-white transition">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}