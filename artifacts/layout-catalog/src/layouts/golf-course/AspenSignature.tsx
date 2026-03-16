import { useState, Fragment } from "react";
import { Phone, Flag, Target, Ruler, Star } from "lucide-react";
import GolfTabs from "../golf-shared/GolfTabs";
import CourseMap from "./shared/CourseMap";
import CourseGallery from "./shared/CourseGallery";
import HoleModal from "./shared/HoleModal";
import type { HoleData } from "./shared/holeData";

const topographyPattern = `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 80c30-10 60 5 100-5s70-20 100-10' fill='none' stroke='%234F794208' stroke-width='1'/%3E%3Cpath d='M0 110c40 10 60-10 100 0s60 15 100 5' fill='none' stroke='%234F794206' stroke-width='1'/%3E%3Cpath d='M0 140c20-5 80 15 100 5s80-20 100-5' fill='none' stroke='%234F794205' stroke-width='1'/%3E%3Cpath d='M0 50c50 10 50-15 100-5s50 20 100 10' fill='none' stroke='%234F794204' stroke-width='1'/%3E%3Cpath d='M0 170c30 5 70-10 100-5s70 15 100 10' fill='none' stroke='%234F794204' stroke-width='1'/%3E%3C/svg%3E")`;

const grassPattern = `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 55c0-8 2-15 0-20s-3-8 0-12 2-10 0-18' fill='none' stroke='%234F794212' stroke-width='1' stroke-linecap='round'/%3E%3Cpath d='M15 58c0-6 1-12 0-18s-2-8 0-10 1-8 0-14' fill='none' stroke='%234F794208' stroke-width='1' stroke-linecap='round'/%3E%3Cpath d='M45 56c0-7 2-13 0-17s-2-6 0-11 2-9 0-15' fill='none' stroke='%234F794208' stroke-width='1' stroke-linecap='round'/%3E%3C/svg%3E")`;

const diagonalLines = `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 0' fill='none' stroke='%23FAF9F608' stroke-width='1'/%3E%3C/svg%3E")`;

const dotPattern = `url("data:image/svg+xml,%3Csvg width='20' height='20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='10' cy='10' r='1' fill='%234F794208'/%3E%3C/svg%3E")`;

const courseStats = [
  { label: "Holes", value: "18", icon: Flag },
  { label: "Par", value: "72", icon: Target },
  { label: "Yards", value: "7,200", icon: Ruler },
  { label: "Rating", value: "74.5", icon: Star },
];

export default function AspenGolfCourse() {
  const [selectedHole, setSelectedHole] = useState<HoleData | null>(null);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#E5F1EE" }}>
      <header className="sticky top-12 z-50 border-b" style={{ backgroundColor: "#FAF9F6", borderColor: "#9BA19C30" }}>
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="text-[#1B3022]">
            <span className="block text-[9px] tracking-[0.2em] text-[#4F7942] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
            <span className="text-2xl tracking-wide uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Esc<span className="text-lg">A</span>pe
            </span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            <nav className="flex items-center gap-7 text-[12px] text-[#9BA19C]">
              {["Our Hotel", "Rooms", "Specials", "Meetings", "Weddings", "Explore Nearby", "Gallery"].map((item) => (
                <a key={item} href="#" className="hover:text-[#1B3022] transition">{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 text-[#9BA19C]">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">888-666-1234</span>
            </div>
          </div>
        </div>
      </header>

      <nav className="border-b bg-white sticky top-[108px] z-40" style={{ backgroundColor: "#FAF9F6", borderColor: "#9BA19C30" }}>
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-10">
          <GolfTabs activeIndex={1} versionId="aspen" activeColor="#1B3022" inactiveColor="#9BA19C" />
        </div>
      </nav>

      <section className="relative py-16 px-8 overflow-hidden" style={{ background: `linear-gradient(180deg, #E5F1EE 0%, #FAF9F6 50%, #E5F1EE 100%)`, backgroundImage: topographyPattern }}>
        <div className="absolute top-0 left-0 w-full h-1" style={{ background: "linear-gradient(90deg, transparent, #4F794230, #9BA19C20, #4F794230, transparent)" }} />
        <div className="absolute top-8 left-8 w-24 h-24 rounded-full opacity-[0.06]" style={{ background: "radial-gradient(circle, #4F7942 0%, transparent 70%)" }} />
        <div className="absolute top-12 right-12 w-32 h-32 rounded-full opacity-[0.04]" style={{ background: "radial-gradient(circle, #9BA19C 0%, transparent 70%)" }} />

        <div className="max-w-3xl mx-auto text-center relative">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-[80px]" style={{ background: "linear-gradient(90deg, transparent, #4F7942)" }} />
            <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase">Course Tour</p>
            <div className="h-px flex-1 max-w-[80px]" style={{ background: "linear-gradient(270deg, transparent, #4F7942)" }} />
          </div>
          <h1 className="text-4xl md:text-5xl text-[#1B3022] mb-6 italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Course Tour
          </h1>
          <p className="text-lg leading-relaxed mb-8 max-w-xl mx-auto" style={{ color: "#9BA19C" }}>
            Explore all 18 holes before you tee off with our immersive course tour — complete with stunning
            views, expert insights, and a preview of every twist and turn.
          </p>
          <a href="#" className="inline-block border border-[#1B3022] text-[#1B3022] px-8 py-3 text-[12px] tracking-[0.2em] uppercase hover:bg-[#1B3022] hover:text-[#FAF9F6] transition">
            Book a Tee Time
          </a>
        </div>
      </section>

      <section className="relative py-8 px-8 overflow-hidden" style={{ backgroundColor: "#1B3022", backgroundImage: diagonalLines }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 20% 50%, #4F794210 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, #9BA19C08 0%, transparent 50%)" }} />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #4F794230, #9BA19C20, #4F794230, transparent)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #4F794230, #9BA19C20, #4F794230, transparent)" }} />
        <div className="max-w-6xl mx-auto relative">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(90deg, transparent, #4F794240)" }} />
            <p className="text-[9px] uppercase tracking-[0.35em]" style={{ color: "#4F7942" }}>Course at a Glance</p>
            <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(270deg, transparent, #4F794240)" }} />
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center max-w-4xl mx-auto">
            {courseStats.map((stat, i) => (
              <Fragment key={stat.label}>
                {i > 0 && (
                  <div className="w-px h-16 justify-self-center relative">
                    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 10%, #4F7942 50%, transparent 90%)", opacity: 0.5 }} />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full" style={{ backgroundColor: "#4F7942", opacity: 0.6, boxShadow: "0 0 8px #4F794280, 0 0 16px #4F794240" }} />
                  </div>
                )}
                <div className="text-center relative justify-self-center">
                  <div className="w-11 h-11 mx-auto mb-2.5 rounded-full flex items-center justify-center relative" style={{ background: "linear-gradient(135deg, #4F794218, #9BA19C10)", border: "1px solid #4F794225", boxShadow: "0 4px 20px rgba(79,121,66,0.08), inset 0 1px 0 #4F794215" }}>
                    <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 30% 30%, #4F794210, transparent 60%)" }} />
                    <stat.icon className="w-4.5 h-4.5 relative" style={{ color: "#4F7942" }} />
                  </div>
                  <p className="text-2xl font-bold mb-1 tracking-tight" style={{ color: "#FAF9F6", fontFamily: "'Playfair Display', Georgia, serif", textShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>{stat.value}</p>
                  <p className="text-[9px] uppercase tracking-[0.25em]" style={{ color: "#4F7942", letterSpacing: "0.25em" }}>{stat.label}</p>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8" style={{ background: "linear-gradient(180deg, #E5F1EE, #E5F1EE)" }} />

      <section className="relative px-8 py-14 overflow-hidden" style={{ backgroundColor: "#E5F1EE", backgroundImage: grassPattern }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: dotPattern, opacity: 0.5 }} />

        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full mb-4" style={{ backgroundColor: "#4F794210", border: "1px solid #4F794215" }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#4F7942" }} />
              <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "#1B3022" }}>Interactive Course Map</span>
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#4F7942" }} />
            </div>
          </div>
          <div className="relative p-4 rounded-sm" style={{ backgroundColor: "#FAF9F6", boxShadow: "0 8px 40px rgba(27,48,34,0.08), 0 2px 8px rgba(27,48,34,0.04)", border: "1px solid #9BA19C30" }}>
            <div className="absolute -top-px left-8 right-8 h-px" style={{ background: "linear-gradient(90deg, transparent, #4F794230, transparent)" }} />
            <CourseMap
              onHoleClick={setSelectedHole}
              markerColor="#1B3022"
              nameColor="#1B3022"
              subtitleColor="#9BA19C"
            />
          </div>
          <div className="flex items-center justify-center mt-6 gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#4F794230", border: "2px solid #4F7942" }} />
            <span className="text-[10px] uppercase tracking-[0.15em]" style={{ color: "#9BA19C" }}>Click any hole marker for details</span>
          </div>
        </div>
      </section>

      <div className="h-8" style={{ background: "linear-gradient(180deg, #E5F1EE, #FAF9F6)" }} />

      <section className="relative py-14 px-8 overflow-hidden" style={{ background: "#FAF9F6" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: topographyPattern, opacity: 0.7 }} />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #4F794220, transparent)" }} />

        <div className="max-w-4xl mx-auto relative">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(90deg, transparent, #4F7942)" }} />
            <p className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "#4F7942" }}>Scenic Views</p>
            <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(270deg, transparent, #4F7942)" }} />
          </div>
          <h2 className="text-2xl italic text-[#1B3022] text-center mb-8" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Course Gallery
          </h2>
          <div className="relative p-3 rounded-sm" style={{ backgroundColor: "#1B3022", boxShadow: "0 12px 48px rgba(27,48,34,0.20)" }}>
            <CourseGallery
              accentColor="#FAF9F6"
              captionColor="#E5F1EE"
              dotActiveColor="#4F7942"
              dotInactiveColor="#9BA19C"
            />
          </div>
        </div>
      </section>

      <div className="h-8" style={{ background: "linear-gradient(180deg, #FAF9F6, #E5F1EE)" }} />

      <section className="relative py-14 px-8 overflow-hidden" style={{ backgroundColor: "#E5F1EE", backgroundImage: dotPattern }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(90deg, transparent, #4F7942)" }} />
              <p className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "#4F7942" }}>What to Expect</p>
              <div className="h-px flex-1 max-w-[60px]" style={{ background: "linear-gradient(270deg, transparent, #4F7942)" }} />
            </div>
            <h2 className="text-2xl italic text-[#1B3022]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Course Highlights
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Signature Holes", desc: "Our signature 7th and 15th holes offer breathtaking ocean views and challenging play that will test golfers of all skill levels.", img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=500&h=300&fit=crop" },
              { title: "Practice Facilities", desc: "Warm up at our driving range, putting green, and short game area — all maintained to championship standards.", img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=500&h=300&fit=crop" },
              { title: "The 19th Hole", desc: "After your round, relax at our clubhouse bar featuring craft cocktails, local wines, and stunning fairway views.", img: "https://images.unsplash.com/photo-1560089000-7433a4ebbd64?w=500&h=300&fit=crop" },
            ].map((item) => (
              <div key={item.title} className="group overflow-hidden rounded-sm" style={{ backgroundColor: "#FAF9F6", boxShadow: "0 4px 20px rgba(27,48,34,0.06)", border: "1px solid #9BA19C20" }}>
                <div className="h-44 overflow-hidden relative">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #1B302230, transparent)" }} />
                </div>
                <div className="p-5 relative">
                  <div className="absolute top-0 left-5 right-5 h-px" style={{ background: "linear-gradient(90deg, transparent, #4F794230, transparent)" }} />
                  <h3 className="text-base font-semibold mb-2 italic" style={{ color: "#1B3022", fontFamily: "'Playfair Display', Georgia, serif" }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#9BA19C" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8" style={{ background: "linear-gradient(180deg, #E5F1EE, #E5F1EE)" }} />

      <section className="relative py-10 px-8" style={{ backgroundColor: "#1B3022", backgroundImage: diagonalLines }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] mb-3" style={{ color: "#4F7942" }}>Ready to Play?</p>
          <h2 className="text-2xl italic mb-4" style={{ color: "#FAF9F6", fontFamily: "'Playfair Display', Georgia, serif" }}>
            Book Your Tee Time Today
          </h2>
          <p className="text-sm mb-6 max-w-lg mx-auto" style={{ color: "#9BA19C" }}>
            Experience our championship course firsthand. Tee times available daily from dawn to dusk.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a href="#" className="inline-block px-8 py-3 text-[12px] tracking-[0.2em] uppercase transition hover:opacity-90" style={{ backgroundColor: "#4F7942", color: "#FAF9F6" }}>
              Book Now
            </a>
            <a href="#" className="inline-block border px-8 py-3 text-[12px] tracking-[0.2em] uppercase transition hover:bg-[#FAF9F6] hover:text-[#1B3022]" style={{ borderColor: "#FAF9F6", color: "#FAF9F6" }}>
              View Rates
            </a>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden pt-14 pb-0" style={{ backgroundColor: "#1B3022" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: topographyPattern, opacity: 0.3 }} />
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "linear-gradient(90deg, #4F7942, #1B3022, #4F7942)" }} />
        <div className="max-w-5xl mx-auto px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="mb-6">
                <span className="block text-[9px] tracking-[0.2em] text-[#4F7942] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
                <span className="text-3xl text-[#FAF9F6]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
              </div>
              <p className="text-sm text-[#9BA19C] leading-relaxed mb-4">
                322 Street Name, City, State 12345<br />
                Reservations: 123-456-789<br />
                Email: example@email.com
              </p>
              <div className="flex gap-4 text-[#9BA19C] text-sm">
                {["f", "X", "ig", "P", "yt"].map((s) => (
                  <a key={s} href="#" className="w-8 h-8 rounded-full flex items-center justify-center transition hover:opacity-70" style={{ backgroundColor: "#4F794215", border: "1px solid #4F794220" }}>{s}</a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl italic text-[#FAF9F6] mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 border text-sm py-2.5 px-3 outline-none" style={{ backgroundColor: "#FAF9F610", borderColor: "#9BA19C30", color: "#FAF9F6" }} />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 border text-sm py-2.5 px-3 outline-none" style={{ backgroundColor: "#FAF9F610", borderColor: "#9BA19C30", color: "#FAF9F6" }} />
              </div>
              <button className="px-6 py-2 text-[12px] font-semibold tracking-wider transition" style={{ backgroundColor: "#4F7942", color: "#FAF9F6" }}>Submit</button>
            </div>
          </div>
        </div>
        <div className="border-t relative" style={{ borderColor: "#4F794220" }}>
          <div className="max-w-5xl mx-auto px-8 py-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-[#9BA19C] tracking-wider uppercase">
            {["Contact", "Press", "Blog", "FAQs", "Event Calendar", "Privacy Policy", "Accessibility", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-[#FAF9F6] transition">{l}</a>
            ))}
          </div>
        </div>
      </footer>

      {selectedHole && (
        <HoleModal
          hole={selectedHole}
          onClose={() => setSelectedHole(null)}
          headingColor="#1B3022"
          accentColor="#4F7942"
          linkColor="#4F7942"
        />
      )}
    </div>
  );
}
