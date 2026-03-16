import { Phone, ArrowRight } from "lucide-react";

const courseDetails = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yardage", value: "7,200" },
  { label: "Slope", value: "138" },
  { label: "Rating", value: "74.5" },
  { label: "Architect", value: "R.T. Jones II" },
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

export default function AspenGolfCourse() {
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

      <section className="px-8">
        <div className="max-w-7xl mx-auto">
          <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1400&h=600&fit=crop&q=80" alt="Golf course" className="w-full h-[50vh] object-cover" />
        </div>
      </section>

      <section className="py-4 px-8 bg-[#F5F0E8]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            {courseDetails.map((d, i) => (
              <div key={d.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-10 bg-[#2C2418]/15" />}
                <div className="text-center">
                  <p className="text-2xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{d.value}</p>
                  <p className="text-[10px] text-[#8B7355] tracking-[0.25em] uppercase mt-0.5">{d.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b border-gray-200 bg-white sticky top-[108px] z-40">
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 1 ? "text-[#2C2418] border-b-2 border-[#2C2418]" : "text-[#8B7355] hover:text-[#2C2418]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-14 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">Golf Course</p>
          <h1 className="text-4xl md:text-6xl text-[#2C2418] mb-6 leading-[1.1]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Championship Layout<br />Like No Other
          </h1>
          <div className="flex items-center gap-4 justify-center mb-6">
            <div className="w-12 h-px bg-[#8B7355]" />
            <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase">Robert Trent Jones II Design</span>
            <div className="w-12 h-px bg-[#8B7355]" />
          </div>
          <p className="text-[#8B7355] text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            Stretching across 7,200 yards of sculpted terrain, our 18-hole championship course
            weaves through rolling hills, ancient oaks, and pristine water features. Every hole
            has been meticulously designed to challenge seasoned players while remaining
            approachable for those new to the game.
          </p>
          <a href="#" className="inline-block bg-[#E8A0A0] text-[#2C2418] border border-[#E8A0A0] px-8 py-3 text-[12px] tracking-[0.2em] uppercase hover:bg-[#d9898a] transition">
            Book a Tee Time
          </a>
        </div>
      </section>

      <section className="py-14 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="https://images.unsplash.com/photo-1592919505780-303950717480?w=800&h=600&fit=crop&q=80" alt="Course aerial view" className="w-full h-[450px] object-cover" />
            </div>
            <div>
              <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-3">Recognition</p>
              <h2 className="text-3xl text-[#2C2418] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                One of the Top Ranked Courses
              </h2>
              <ul className="space-y-3 mb-6">
                {rankedFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[#8B7355]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8B7355]" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="text-[#8B7355] leading-relaxed mb-6">
                Recognized by Golf Digest as a regional best, our course combines strategic design
                with natural beauty. From the dramatic par-3 island green to the risk-reward par-5
                finisher, every hole tells a story and leaves a lasting impression.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-[#8B7355] text-sm tracking-wider uppercase hover:text-[#2C2418] transition">
                View Details <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#FAF7F2] to-[#E8F0ED]" />

      <section className="py-14 px-8 bg-[#E8F0ED]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">Hole by Hole</p>
            <h2 className="text-3xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Explore the Course</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {holes.map((hole) => (
              <div key={hole.number} className="bg-white p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    Hole {hole.number}
                  </h3>
                  <span className="text-6xl font-bold text-[#E8E0D4]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {String(hole.number).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-center gap-6 mb-4">
                  <div className="text-center">
                    <p className="text-lg font-bold text-[#2C2418]">PAR {hole.par}</p>
                  </div>
                  <div className="w-px h-8 bg-[#2C2418]/15" />
                  <div className="text-center">
                    <p className="text-sm text-[#8B7355]">{hole.yards} Yards</p>
                  </div>
                  <div className="w-px h-8 bg-[#2C2418]/15" />
                  <div className="text-center">
                    <p className="text-sm text-[#8B7355]">HCP {hole.handicap}</p>
                  </div>
                </div>
                <p className="text-sm text-[#8B7355] leading-relaxed">{hole.description}</p>
              </div>
            ))}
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
                {["f", "X", "ig", "P", "yt"].map((s) => (
                  <a key={s} href="#" className="hover:text-[#2C2418] transition">{s}</a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl italic text-[#2C2418] mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 bg-white/30 border border-[#4A3728]/30 text-[#2C2418] text-sm py-2.5 px-3 placeholder:text-[#4A3728]/60 outline-none" />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-white/30 border border-[#4A3728]/30 text-[#2C2418] text-sm py-2.5 px-3 placeholder:text-[#4A3728]/60 outline-none" />
              </div>
              <button className="bg-[#2C2418] text-white px-6 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#3D2E1E] transition">Submit</button>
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
