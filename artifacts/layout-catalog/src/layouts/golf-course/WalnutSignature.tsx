import { useState } from "react";
import { Phone, Bell } from "lucide-react";
import CourseMap from "./shared/CourseMap";
import HoleModal from "./shared/HoleModal";
import type { HoleData } from "./shared/holeData";

export default function WalnutGolfCourse() {
  const [selectedHole, setSelectedHole] = useState<HoleData | null>(null);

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

      <nav className="border-b border-[#3B4A2C]/15 bg-[#F5F2ED]">
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 1 ? "text-[#3B4A2C] border-b-2 border-[#3B4A2C]" : "text-gray-400 hover:text-[#3B4A2C]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="bg-[#F5F2ED] py-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#C64A2C] text-sm tracking-[0.3em] uppercase mb-4">Course Tour</p>
          <h1 className="text-3xl md:text-4xl text-gray-900 mb-6 tracking-wide italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Course Tour
          </h1>
          <div className="w-12 h-0.5 bg-black mx-auto mb-8" />
          <p className="text-gray-500 leading-relaxed text-lg max-w-xl mx-auto mb-8">
            Explore all 18 holes before you tee off with our immersive course tour — complete with stunning
            views, expert insights, and a preview of every twist and turn.
          </p>
          <a href="#" className="inline-block bg-[#C64A2C] text-white px-8 py-3 text-[12px] font-semibold tracking-wider hover:bg-[#B5432A] transition">
            Book a Tee Time
          </a>
        </div>
      </section>

      <section className="bg-[#F5F2ED] px-8 pb-20">
        <div className="max-w-4xl mx-auto">
          <CourseMap
            onHoleClick={setSelectedHole}
            markerColor="#3B4A2C"
            nameColor="#3B4A2C"
            subtitleColor="#C64A2C"
          />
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

      {selectedHole && (
        <HoleModal
          hole={selectedHole}
          onClose={() => setSelectedHole(null)}
          headingColor="#3B4A2C"
          accentColor="#C64A2C"
          linkColor="#3B4A2C"
        />
      )}
    </div>
  );
}
