import { ArrowDown, Menu, Phone, ArrowRight } from "lucide-react";

const courseDetails = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yardage", value: "7,200" },
  { label: "Slope", value: "138" },
  { label: "Rating", value: "74.5" },
];

const holes = [
  { number: 1, par: 4, yards: 425, handicap: 7, description: "A welcoming opener with a wide fairway that narrows near the green. A large bunker guards the right side, while mature oaks line the left." },
  { number: 2, par: 5, yards: 545, handicap: 3, description: "A sweeping dogleg left that rewards a well-placed tee shot. The layup area is generous, but the approach must carry a creek fronting the green." },
  { number: 3, par: 3, yards: 185, handicap: 13, description: "The signature island green surrounded by native grasses and sand. Club selection is everything on this picturesque par 3." },
  { number: 4, par: 4, yards: 410, handicap: 9, description: "A straight hole with a slightly elevated green. Two deep bunkers frame the putting surface, demanding precision on approach." },
];

const rankedFeatures = [
  "Championship-caliber layout",
  "Pristine course conditions year-round",
  "Strategic water features on 12 holes",
];

export default function MahoganyGolfCourse() {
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
            The<br />
            <span className="text-white/40">Course</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md mb-8">Explore every hole of our championship layout.</p>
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
            Stretching across 7,200 yards of sculpted terrain, our 18-hole championship course
            weaves through rolling hills, ancient oaks, and pristine water features. Every hole
            has been meticulously designed to challenge seasoned players while remaining
            approachable for those new to the game.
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
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 1 ? "text-[#2D3B2D] border-b-2 border-[#C4A86C]" : "text-[#5A6B5A] hover:text-[#2D3B2D]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#C4A86C] text-sm tracking-[0.3em] uppercase mb-4">Golf Course</p>
          <h1 className="text-3xl md:text-5xl font-bold text-[#2D3B2D] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Championship Layout Like No Other
          </h1>
          <p className="text-[#5A6B5A] text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            From elevated tees overlooking valleys to greens guarded by crystalline water features,
            every hole is a masterpiece of strategic design. Our course has earned recognition as
            one of the finest championship layouts in the region.
          </p>
          <a href="#" className="inline-block bg-[#2D3B2D] text-white px-8 py-3 text-[12px] font-semibold tracking-wider uppercase hover:bg-[#243024] transition">
            Book a Tee Time
          </a>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="border border-[#C4A86C]/30 p-2">
            <img src="https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=600&fit=crop&q=80" alt="Course aerial" className="w-full h-[380px] object-cover" />
          </div>
          <div>
            <p className="text-[#C4A86C] text-sm tracking-[0.3em] uppercase mb-3">Recognition</p>
            <h2 className="text-3xl font-bold text-[#2D3B2D] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              One of the Top Ranked Courses
            </h2>
            <ul className="space-y-3 mb-6">
              {rankedFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[#5A6B5A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C4A86C]" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="text-[#5A6B5A] leading-relaxed mb-6">
              From the dramatic par-3 island green to the risk-reward par-5 finisher, every hole
              tells a story and leaves a lasting impression on golfers of all abilities.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-[#C4A86C] text-sm tracking-wider uppercase hover:text-[#2D3B2D] transition">
              View Details <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 bg-[#2D3B2D]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-3 text-center text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Explore the Course</h2>
          <p className="text-white/50 text-center text-sm tracking-widest uppercase mb-12">Hole by Hole</p>
          <div className="grid md:grid-cols-2 gap-6">
            {holes.map((hole) => (
              <div key={hole.number} className="border border-[#C4A86C]/30 p-8 bg-black/20 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">Hole {hole.number}</h3>
                  <span className="text-5xl font-bold text-white/10">{String(hole.number).padStart(2, "0")}</span>
                </div>
                <div className="flex items-center gap-6 mb-4 text-sm">
                  <span className="font-bold text-[#C4A86C] uppercase">Par {hole.par}</span>
                  <span className="w-px h-5 bg-white/20" />
                  <span className="text-white/60">{hole.yards} Yards</span>
                  <span className="w-px h-5 bg-white/20" />
                  <span className="text-white/60">HCP {hole.handicap}</span>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">{hole.description}</p>
              </div>
            ))}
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
