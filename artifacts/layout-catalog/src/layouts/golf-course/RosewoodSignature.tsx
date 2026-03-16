import { Phone, ArrowUpRight, ArrowRight, Facebook, Twitter, Instagram } from "lucide-react";

const courseStats = [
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

const navLinks = ["Our Hotel", "Your Stay", "Dining", "Weddings & Groups", "Gallery", "Explore", "Specials"];

export default function RosewoodGolfCourse() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-200 sticky top-12 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg tracking-[0.15em] text-[#1B2A4A] font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
            <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase">Hotel</span>
          </div>
          <nav className="hidden lg:flex items-center gap-5 text-[11px] text-gray-600 tracking-wider uppercase font-medium">
            {navLinks.map((item) => (
              <a key={item} href="#" className="hover:text-gray-900 transition whitespace-nowrap">{item}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span className="hidden md:flex items-center gap-1.5 text-[11px] text-[#8B6914] tracking-wider font-medium uppercase">
              <Phone className="w-3.5 h-3.5" /> Call: 888-666-1234
            </span>
            <button className="border border-[#1B2A4A] text-[#1B2A4A] px-5 py-2 text-[10px] font-bold tracking-wider uppercase hover:bg-[#1B2A4A] hover:text-white transition">
              Check Availability
            </button>
          </div>
        </div>
      </header>

      <section className="px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-[55vh] overflow-hidden">
            <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1400&h=700&fit=crop&q=80" alt="Golf course" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Championship Golf</p>
              <h1 className="text-3xl font-bold text-white">The Golf Course</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-8 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            {courseStats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-12 bg-gray-200" />}
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{s.value}</p>
                  <p className="text-[10px] text-gray-500 tracking-[0.25em] uppercase mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 flex items-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 1 ? "text-[#1B2A4A] border-b-2 border-[#8B6914]" : "text-gray-400 hover:text-[#1B2A4A]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="px-6 py-14">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#8B6914] text-xs font-medium uppercase tracking-wider mb-3">Golf Course</p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Championship Layout Like No Other
          </h1>
          <p className="text-gray-500 leading-relaxed text-[15px] mb-8 max-w-2xl mx-auto">
            Stretching across 7,200 yards of sculpted terrain, our 18-hole championship course
            weaves through rolling hills, ancient oaks, and pristine water features. Every hole
            has been meticulously designed to challenge seasoned players while remaining
            approachable for those new to the game.
          </p>
          <button className="bg-[#4A5168] text-white px-8 py-3 text-sm font-semibold tracking-wider uppercase hover:bg-[#3D4459] transition">
            Book a Tee Time
          </button>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
          <div className="overflow-hidden">
            <img src="https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=600&fit=crop&q=80" alt="Course aerial" className="w-full h-[400px] object-cover" />
          </div>
          <div>
            <p className="text-[#8B6914] text-xs font-medium uppercase tracking-wider mb-3">Recognition</p>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">One of the Top Ranked Courses</h2>
            <ul className="space-y-2 mb-5">
              {rankedFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-gray-600 text-sm">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8B6914]" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="text-gray-500 leading-relaxed text-sm mb-6">
              From the dramatic par-3 island green to the risk-reward par-5 finisher,
              every hole tells a story and leaves a lasting impression.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-[#1B2A4A] text-sm font-semibold tracking-wider uppercase hover:text-[#8B6914] transition">
              View Details <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Explore the Course</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {holes.map((hole) => (
              <div key={hole.number} className="bg-white p-6 border border-gray-100 hover:border-gray-300 transition">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">Hole {hole.number}</h3>
                  <span className="text-4xl font-bold text-gray-100">{String(hole.number).padStart(2, "0")}</span>
                </div>
                <div className="flex items-center gap-5 mb-3 text-sm">
                  <span className="font-bold text-[#8B6914]">PAR {hole.par}</span>
                  <span className="w-px h-4 bg-gray-200" />
                  <span className="text-gray-500">{hole.yards} Yards</span>
                  <span className="w-px h-4 bg-gray-200" />
                  <span className="text-gray-500">HCP {hole.handicap}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{hole.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative bg-[#343A50] text-white">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 0l12 12-12 12L0 12z' fill='none' stroke='%23ffffff' stroke-width='0.5'/%3E%3Cpath d='M12 4l8 8-8 8-8-8z' fill='none' stroke='%23ffffff' stroke-width='0.3'/%3E%3C/svg%3E")`, backgroundSize: "24px 24px" }} />
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <div className="mb-6">
                  <span className="text-xl tracking-[0.15em] font-semibold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
                  <span className="block text-[9px] tracking-[0.35em] text-white/50 uppercase">Hotel</span>
                </div>
                <div className="text-sm text-white/70 space-y-1 mb-6">
                  <p>310 W. 40th Street, New York, NY 10018</p>
                  <p>Direct: 646-609-5122</p>
                  <p>info@madeuphotel.com</p>
                </div>
                <div className="flex items-center gap-4 text-white/50">
                  <a href="#" className="hover:text-white transition"><Facebook className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-white transition"><Twitter className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-white transition"><Instagram className="w-4 h-4" /></a>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Ready To Book Your Tee Time?</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="Name" className="bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder:text-white/40 outline-none" />
                  <input type="email" placeholder="Email" className="bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder:text-white/40 outline-none" />
                </div>
                <button className="border border-white text-white px-6 py-2.5 text-xs font-bold tracking-wider uppercase hover:bg-white hover:text-[#343A50] transition mt-4">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
              <nav className="flex items-center gap-5 text-[10px] text-white/40 tracking-wider uppercase font-medium">
                {["Contact", "Press Room", "Fact Sheet", "Partners"].map((link) => (
                  <a key={link} href="#" className="hover:text-white transition">{link}</a>
                ))}
              </nav>
              <p className="text-[10px] text-white/30">&copy; 2025 Madeup Hotel, All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
