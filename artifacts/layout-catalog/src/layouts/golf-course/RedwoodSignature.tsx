import { ArrowRight, ChevronDown, Facebook, Instagram, Youtube } from "lucide-react";

const courseStats = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yards", value: "7,200" },
  { label: "Slope", value: "138" },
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

export default function RedwoodGolfCourse() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <header className="fixed top-12 left-0 right-0 z-50 bg-[#3D4A3A] text-white">
        <div className="max-w-7xl mx-auto px-8 h-14 flex items-center justify-between">
          <div className="flex-shrink-0">
            <span className="text-xl tracking-[0.15em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
            <span className="block text-[8px] tracking-[0.35em] text-white/70 -mt-1 uppercase">Hotel</span>
          </div>
          <nav className="hidden lg:flex items-center gap-5 text-[11px] tracking-wider uppercase">
            {["About Us", "Rooms", "Dining", "Meetings & Events", "Offers"].map((item) => (
              <a key={item} href="#" className="hover:text-white/70 transition">{item}</a>
            ))}
            <a href="#" className="hover:text-white/70 transition flex items-center gap-1">Explore <ChevronDown className="w-3 h-3" /></a>
            {["Gallery", "FAQs"].map((item) => (
              <a key={item} href="#" className="hover:text-white/70 transition">{item}</a>
            ))}
          </nav>
          <button className="bg-[#C2703E] hover:bg-[#A85E33] text-white px-5 py-2.5 text-[11px] font-bold tracking-wider uppercase transition flex-shrink-0">
            Book Your Stay
          </button>
        </div>
      </header>

      <section className="h-[70vh] relative">
        <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1600&h=900&fit=crop&q=80" alt="Golf course" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-1/3 left-8 md:left-16">
          <p className="text-white text-xs tracking-[0.3em] uppercase mb-4">Championship Golf</p>
          <h1 className="text-white text-3xl md:text-5xl uppercase tracking-wider leading-snug font-light">
            The Golf<br />Course
          </h1>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">Our Course</p>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-[1.15]">
                7,200 yards of strategic perfection.
              </h2>
              <div className="w-16 h-px bg-[#C2703E] mb-8" />
              <p className="text-gray-500 leading-relaxed text-lg">
                Our championship course weaves through rolling terrain, ancient oaks, and
                crystalline water features. Every hole tells a story — from the dramatic
                par-3 island green to the risk-reward par-5 finisher.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {courseStats.map((s) => (
                <div key={s.label} className="text-center py-8 bg-[#F5F0E8]">
                  <p className="text-3xl font-light text-[#3D4A3A]">{s.value}</p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#3D4A3A]/60 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-8 flex items-center justify-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[11px] tracking-[0.2em] uppercase transition whitespace-nowrap ${i === 1 ? "text-gray-900 border-b-2 border-[#C2703E]" : "text-gray-400 hover:text-gray-900"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">Golf Course</p>
          <h1 className="text-3xl md:text-5xl font-light text-gray-900 mb-8 leading-[1.15]">
            A Championship Layout Like No Other
          </h1>
          <div className="w-16 h-px bg-[#C2703E] mx-auto mb-8" />
          <p className="text-gray-500 leading-relaxed text-lg max-w-2xl mx-auto mb-10">
            Stretching across 7,200 yards of sculpted terrain, our 18-hole championship course
            weaves through rolling hills, ancient oaks, and pristine water features. Every hole
            has been meticulously designed to challenge seasoned players while remaining
            approachable for those new to the game.
          </p>
          <a href="#" className="inline-flex items-center gap-2 bg-[#C2703E] hover:bg-[#A85E33] text-white px-8 py-3 text-xs font-bold tracking-wider uppercase transition">
            Book a Tee Time <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <section className="py-0">
        <div className="grid lg:grid-cols-2">
          <div>
            <img src="https://images.unsplash.com/photo-1592919505780-303950717480?w=900&h=600&fit=crop&q=80" alt="Course aerial" className="w-full h-[70vh] object-cover" />
          </div>
          <div className="flex items-center px-8 lg:px-20 py-20">
            <div>
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-4">Recognition</p>
              <h2 className="text-3xl font-light text-gray-900 mb-6">One of the Top Ranked Courses</h2>
              <ul className="space-y-3 mb-6">
                {rankedFeatures.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-gray-500 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C2703E]" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="text-gray-500 leading-relaxed mb-8">
                From the dramatic par-3 island green to the risk-reward par-5 finisher,
                every hole tells a story and leaves a lasting impression.
              </p>
              <a href="#" className="text-xs tracking-[0.2em] uppercase text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-600 transition inline-flex items-center gap-2">
                View Details <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-[#F5F0E8]">
        <div className="max-w-5xl mx-auto">
          <div className="w-12 h-px bg-[#3D4A3A]/30 mx-auto mb-10" />
          <h2 className="text-2xl md:text-3xl tracking-[0.15em] uppercase text-center text-[#3D4A3A] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Explore the Course</h2>
          <p className="text-center text-xs tracking-[0.2em] text-[#3D4A3A]/60 uppercase mb-16">Hole by Hole</p>
          <div className="grid md:grid-cols-2 gap-8">
            {holes.map((hole) => (
              <div key={hole.number} className="bg-white p-8 text-center">
                <p className="text-xs tracking-[0.2em] text-[#3D4A3A]/40 uppercase mb-2">Hole</p>
                <h3 className="text-4xl font-light text-[#3D4A3A] mb-4">{String(hole.number).padStart(2, "0")}</h3>
                <div className="flex items-center justify-center gap-6 mb-4 text-sm">
                  <span className="font-bold text-[#C2703E] uppercase">Par {hole.par}</span>
                  <span className="w-px h-5 bg-gray-200" />
                  <span className="text-[#3D4A3A]/60">{hole.yards} Yards</span>
                  <span className="w-px h-5 bg-gray-200" />
                  <span className="text-[#3D4A3A]/60">HCP {hole.handicap}</span>
                </div>
                <p className="text-[#3D4A3A]/60 text-sm leading-relaxed">{hole.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#F5F0E8] text-[#3D4A3A] px-8">
        <div className="max-w-3xl mx-auto text-center pt-16 pb-6">
          <div className="mb-6">
            <span className="text-3xl tracking-[0.15em] block" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>MADEUP</span>
            <span className="block text-xs tracking-[0.35em] text-[#3D4A3A]/60 mt-1 uppercase">Hotel</span>
          </div>
          <p className="text-sm text-[#3D4A3A]/70 mb-2">322 Street name, City, State 91505</p>
          <p className="text-sm text-[#3D4A3A]/70">
            Reservations: <a href="#" className="text-[#C2703E] hover:underline">123.456.7890</a>
            {" | "}
            Email: <a href="#" className="text-[#C2703E] hover:underline">example@email.com</a>
          </p>
          <hr className="border-[#3D4A3A]/20 my-8" />
          <div className="flex justify-center gap-8 text-[12px] tracking-wider uppercase mb-8">
            {["Contact Us", "Careers", "Blog", "FAQs"].map((link) => (
              <a key={link} href="#" className="hover:text-[#C2703E] transition">{link}</a>
            ))}
          </div>
          <div className="flex justify-center gap-5 mb-8">
            <a href="#" className="text-[#3D4A3A]/60 hover:text-[#3D4A3A] transition"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-[#3D4A3A]/60 hover:text-[#3D4A3A] transition"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-[#3D4A3A]/60 hover:text-[#3D4A3A] transition"><Youtube className="w-5 h-5" /></a>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-[#3D4A3A]/50 pb-6">
            <a href="#" className="hover:text-[#3D4A3A] transition">Privacy Policy</a>
            <a href="#" className="hover:text-[#3D4A3A] transition">Sitemap</a>
            <a href="#" className="hover:text-[#3D4A3A] transition">Accessibility</a>
            <span>&copy; 2025 Madeup Hotel. All Rights Reserved</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
