import { useState } from "react";
import { Phone, Facebook, Twitter, Instagram } from "lucide-react";
import CourseMap from "./shared/CourseMap";
import HoleModal from "./shared/HoleModal";
import type { HoleData } from "./shared/holeData";

const navLinks = ["Our Hotel", "Your Stay", "Dining", "Weddings & Groups", "Gallery", "Explore", "Specials"];

export default function RosewoodGolfCourse() {
  const [selectedHole, setSelectedHole] = useState<HoleData | null>(null);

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
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#8B6914] text-xs font-medium uppercase tracking-wider mb-3">Course Tour</p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-5 italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Course Tour
          </h1>
          <p className="text-gray-500 leading-relaxed text-[15px] mb-8 max-w-xl mx-auto">
            Explore all 18 holes before you tee off with our immersive course tour — complete with stunning
            views, expert insights, and a preview of every twist and turn.
          </p>
          <button className="bg-[#4A5168] text-white px-8 py-3 text-sm font-semibold tracking-wider uppercase hover:bg-[#3D4459] transition">
            Book a Tee Time
          </button>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <CourseMap
            onHoleClick={setSelectedHole}
            markerColor="#1B2A4A"
            nameColor="#1B2A4A"
            subtitleColor="#8B6914"
          />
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

      {selectedHole && (
        <HoleModal
          hole={selectedHole}
          onClose={() => setSelectedHole(null)}
          headingColor="#1B2A4A"
          accentColor="#1B2A4A"
          linkColor="#8B6914"
        />
      )}
    </div>
  );
}
