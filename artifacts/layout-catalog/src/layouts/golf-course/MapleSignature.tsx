import { Phone, ChevronRight } from "lucide-react";

const courseStats = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yardage", value: "7,200" },
  { label: "Slope Rating", value: "138" },
  { label: "Course Rating", value: "74.5" },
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

export default function MapleGolfCourse() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white sticky top-12 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-1.5 text-[#1a1a2e] text-[12px]">
              <Phone className="w-3.5 h-3.5" />
              <span>123-456-7890</span>
            </div>
            <div className="text-center text-[#1a1a2e]">
              <span className="text-2xl tracking-[0.15em] italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>ESCAPE</span>
              <span className="block text-[9px] tracking-[0.35em] uppercase -mt-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
            </div>
            <button className="border border-[#1a1a2e] text-[#1a1a2e] px-5 py-2 text-[12px] tracking-wider hover:bg-[#1a1a2e] hover:text-white transition">
              Book Now
            </button>
          </div>
          <nav className="flex items-center justify-center gap-8 pb-3 text-[11px] text-[#1a1a2e] tracking-[0.15em] uppercase">
            {["About Us", "Rooms", "Dining", "Meetings & Events", "Offers", "Explore", "Gallery"].map((item) => (
              <a key={item} href="#" className="hover:text-[#8B7355] transition">{item}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative w-full h-[550px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1440&h=640&fit=crop" alt="Golf course" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-white/70 text-xs uppercase tracking-[0.25em] mb-3">Championship Golf</p>
          <p className="text-white text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The Golf Course</p>
        </div>
      </section>

      <section className="py-10 px-4 bg-[#f8f6f3]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            {courseStats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-12 bg-[#1a1a2e]/15" />}
                <div className="text-center">
                  <p className="text-3xl text-[#1a1a2e]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{s.value}</p>
                  <p className="text-[10px] text-gray-500 tracking-[0.25em] uppercase mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 1 ? "text-[#1a1a2e] border-b-2 border-[#1a1a2e]" : "text-gray-400 hover:text-[#1a1a2e]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#8B7355] mb-4">Golf Course</p>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1a1a2e] mb-6">A Championship Layout Like No Other</h1>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-6" />
          <p className="text-gray-600 leading-relaxed text-lg mb-8">
            Stretching across 7,200 yards of sculpted terrain, our 18-hole championship course
            weaves through rolling hills, ancient oaks, and pristine water features. Every hole
            has been meticulously designed to challenge seasoned players while remaining
            approachable for those new to the game.
          </p>
          <a href="#" className="inline-block border-2 border-[#1a1a2e] text-[#1a1a2e] px-8 py-3 text-[12px] tracking-wider uppercase hover:bg-[#1a1a2e] hover:text-white transition">
            Book a Tee Time
          </a>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=600&fit=crop&q=80" alt="Course aerial" className="w-full h-[400px] object-cover" />
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#8B7355] mb-2">Recognition</p>
            <h2 className="text-2xl font-serif font-bold text-[#1a1a2e] mb-4">One of the Top Ranked Courses</h2>
            <div className="w-12 h-px bg-[#8B7355] mb-4" />
            <ul className="space-y-2 text-gray-600 text-sm mb-6">
              {rankedFeatures.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-[#8B7355]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-gray-600 leading-relaxed mb-6">
              Recognized by Golf Digest as a regional best, our course combines strategic design
              with natural beauty. From the dramatic par-3 island green to the risk-reward par-5
              finisher, every hole tells a story.
            </p>
            <a href="#" className="inline-block border-2 border-[#1a1a2e] text-[#1a1a2e] px-6 py-3 text-[12px] tracking-wider uppercase hover:bg-[#1a1a2e] hover:text-white transition">
              View Details
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#f8f6f3]">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B7355] text-center mb-3">Hole by Hole</p>
          <h2 className="text-3xl font-serif font-bold text-center text-[#1a1a2e] mb-3">Explore the Course</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-12" />
          <div className="grid md:grid-cols-2 gap-8">
            {holes.map((hole) => (
              <div key={hole.number} className="bg-white border border-gray-100 p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-serif font-bold text-[#1a1a2e]">Hole {hole.number}</h3>
                  <span className="text-5xl font-bold text-gray-100">{String(hole.number).padStart(2, "0")}</span>
                </div>
                <div className="flex items-center gap-6 mb-4 text-sm">
                  <span className="font-bold text-[#1a1a2e] uppercase">Par {hole.par}</span>
                  <span className="w-px h-5 bg-gray-200" />
                  <span className="text-gray-500">{hole.yards} Yards</span>
                  <span className="w-px h-5 bg-gray-200" />
                  <span className="text-gray-500">HCP {hole.handicap}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{hole.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative text-white">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1440&h=500&fit=crop&q=80" alt="Mountains" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#2C4A6E]/85" />
        </div>
        <div className="relative z-10 pt-14 pb-0">
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid md:grid-cols-4 gap-10 mb-10">
              <div>
                <h3 className="text-xl font-bold tracking-wide uppercase mb-6">Sign Up For Exclusive News</h3>
                <div className="flex gap-2 mb-3">
                  <input type="email" placeholder="Enter your email" className="flex-1 bg-white/20 border border-white/30 text-white text-sm py-2.5 px-3 placeholder:text-white/60 outline-none" />
                  <button className="bg-white/20 border border-white/30 text-white px-4 py-2.5 text-[12px] tracking-wider hover:bg-white/30 transition">Subscribe</button>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-4">Contact Us</h4>
                <div className="space-y-3 text-sm text-white/70">
                  <p>322 Street name, City, State 91505</p>
                  <p>123.456.7890</p>
                  <p>example@email.com</p>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-4">Links</h4>
                <div className="space-y-2">
                  {["Contact Us", "Careers", "Blog", "FAQs", "Accessibility"].map((l) => (
                    <a key={l} href="#" className="block text-sm text-white/70 hover:text-white transition">{l}</a>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-4">Follow Us</h4>
                <div className="space-y-3">
                  {["Facebook", "Instagram", "Twitter", "Youtube"].map((s) => (
                    <a key={s} href="#" className="block text-sm text-white/70 hover:text-white transition">{s}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20">
            <div className="max-w-6xl mx-auto px-8 py-4 flex flex-wrap items-center justify-between text-[11px] text-white/50">
              <span>&copy; 2025 Escape Hotel. All Rights Reserved</span>
              <div className="flex gap-6">
                {["Privacy Policy", "Terms of Service", "Sitemap"].map((l) => (
                  <a key={l} href="#" className="underline hover:text-white transition">{l}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
