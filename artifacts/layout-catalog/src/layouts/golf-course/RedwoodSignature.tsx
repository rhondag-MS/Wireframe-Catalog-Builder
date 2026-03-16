import { useState } from "react";
import { ChevronDown, Facebook, Instagram, Youtube } from "lucide-react";
import CourseMap from "./shared/CourseMap";
import HoleModal from "./shared/HoleModal";
import type { HoleData } from "./shared/holeData";

export default function RedwoodGolfCourse() {
  const [selectedHole, setSelectedHole] = useState<HoleData | null>(null);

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

      <div className="pt-[104px]" />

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
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">Course Tour</p>
          <h1 className="text-3xl md:text-5xl font-light text-gray-900 mb-8 italic leading-[1.15]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Course Tour
          </h1>
          <div className="w-16 h-px bg-[#C2703E] mx-auto mb-8" />
          <p className="text-gray-500 leading-relaxed text-lg max-w-xl mx-auto mb-10">
            Explore all 18 holes before you tee off with our immersive course tour — complete with stunning
            views, expert insights, and a preview of every twist and turn.
          </p>
          <a href="#" className="inline-block border border-gray-900 text-gray-900 px-8 py-3 text-xs tracking-[0.2em] uppercase hover:bg-gray-900 hover:text-white transition">
            Book a Tee Time
          </a>
        </div>
      </section>

      <section className="px-8 pb-24">
        <div className="max-w-4xl mx-auto">
          <CourseMap
            onHoleClick={setSelectedHole}
            markerColor="#3D4A3A"
            nameColor="#3D4A3A"
            subtitleColor="#C2703E"
          />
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

      {selectedHole && (
        <HoleModal
          hole={selectedHole}
          onClose={() => setSelectedHole(null)}
          headingColor="#3D4A3A"
          accentColor="#C2703E"
          linkColor="#C2703E"
        />
      )}
    </div>
  );
}
