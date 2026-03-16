import { useState } from "react";
import { Menu, Phone } from "lucide-react";
import GolfTabs from "../golf-shared/GolfTabs";
import CourseMap from "./shared/CourseMap";
import CourseGallery from "./shared/CourseGallery";
import HoleModal from "./shared/HoleModal";
import type { HoleData } from "./shared/holeData";

export default function MahoganyGolfCourse() {
  const [selectedHole, setSelectedHole] = useState<HoleData | null>(null);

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

      <div className="pt-[112px]" />

      <nav className="border-b border-[#C4A86C]/20 bg-[#FAF5ED]">
        <div className="max-w-5xl mx-auto px-8 flex items-center justify-center gap-10">
          <GolfTabs activeIndex={1} versionId="mahogany" activeColor="#2D3B2D" inactiveColor="#5A6B5A" underlineColor="#C4A86C" />
        </div>
      </nav>

      <section className="py-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#C4A86C] text-sm tracking-[0.3em] uppercase mb-4">Course Tour</p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#2D3B2D] mb-6 italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Course Tour
          </h1>
          <p className="text-[#5A6B5A] text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Explore all 18 holes before you tee off with our immersive course tour — complete with stunning
            views, expert insights, and a preview of every twist and turn.
          </p>
          <a href="#" className="inline-block bg-[#2D3B2D] text-white px-8 py-3 text-[12px] font-semibold tracking-wider uppercase hover:bg-[#243024] transition">
            Book a Tee Time
          </a>
        </div>
      </section>

      <section className="px-8 pb-12">
        <div className="max-w-4xl mx-auto">
          <CourseMap
            onHoleClick={setSelectedHole}
            markerColor="#2D3B2D"
            nameColor="#2D3B2D"
            subtitleColor="#C4A86C"
          />
        </div>
      </section>

      <section className="px-8 pb-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl italic text-[#2D3B2D] text-center mb-8" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Course Gallery
          </h2>
          <CourseGallery
            accentColor="#2D3B2D"
            captionColor="#5A6B5A"
            dotActiveColor="#2D3B2D"
            dotInactiveColor="#C4A86C80"
          />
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

      {selectedHole && (
        <HoleModal
          hole={selectedHole}
          onClose={() => setSelectedHole(null)}
          headingColor="#2D3B2D"
          accentColor="#2D3B2D"
          linkColor="#C4A86C"
        />
      )}
    </div>
  );
}
