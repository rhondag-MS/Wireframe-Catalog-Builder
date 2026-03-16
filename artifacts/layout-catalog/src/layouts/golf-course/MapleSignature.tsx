import { useState } from "react";
import { Phone } from "lucide-react";
import GolfTabs from "../golf-shared/GolfTabs";
import CourseMap from "./shared/CourseMap";
import CourseGallery from "./shared/CourseGallery";
import HoleModal from "./shared/HoleModal";
import type { HoleData } from "./shared/holeData";

export default function MapleGolfCourse() {
  const [selectedHole, setSelectedHole] = useState<HoleData | null>(null);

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

      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-center gap-10">
          <GolfTabs activeIndex={1} versionId="maple" activeColor="#1a1a2e" inactiveColor="rgb(156,163,175)" />
        </div>
      </nav>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#8B7355] mb-4">Course Tour</p>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1a1a2e] mb-6 italic">Course Tour</h1>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-6" />
          <p className="text-gray-600 leading-relaxed text-lg mb-8 max-w-xl mx-auto">
            Explore all 18 holes before you tee off with our immersive course tour — complete with stunning
            views, expert insights, and a preview of every twist and turn.
          </p>
          <a href="#" className="inline-block border-2 border-[#1a1a2e] text-[#1a1a2e] px-8 py-3 text-[12px] tracking-wider uppercase hover:bg-[#1a1a2e] hover:text-white transition">
            Book a Tee Time
          </a>
        </div>
      </section>

      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <CourseMap
            onHoleClick={setSelectedHole}
            markerColor="#1a1a2e"
            nameColor="#1a1a2e"
            subtitleColor="#8B7355"
          />
        </div>
      </section>

      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-bold italic text-[#1a1a2e] text-center mb-8">Course Gallery</h2>
          <CourseGallery
            accentColor="#1a1a2e"
            captionColor="#666"
            dotActiveColor="#1a1a2e"
            dotInactiveColor="#ccc"
          />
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

      {selectedHole && (
        <HoleModal
          hole={selectedHole}
          onClose={() => setSelectedHole(null)}
          headingColor="#1a1a2e"
          accentColor="#1a1a2e"
          linkColor="#1a1a2e"
        />
      )}
    </div>
  );
}
