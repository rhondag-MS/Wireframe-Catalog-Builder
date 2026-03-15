import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        <div className="flex items-center gap-8">
          <a href="#" className="text-2xl font-bold tracking-[0.2em] text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            MAPLE
          </a>
          <nav className="hidden lg:flex items-center gap-6">
            {["Home", "About", "Rooms", "Dining", "Meetings", "Gallery"].map((item) => (
              <a key={item} href="#" className="text-[13px] uppercase tracking-widest text-gray-600 hover:text-gray-900 transition-colors">
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-5">
          <a href="tel:408-200-2211" className="hidden md:flex items-center gap-2 text-sm text-gray-600">
            <Phone className="w-4 h-4" />
            408-200-2211
          </a>
          <button className="bg-gray-900 text-white px-6 py-2.5 text-xs uppercase tracking-widest font-medium hover:bg-gray-800 transition">
            Reserve
          </button>
          <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t px-6 py-6 space-y-4">
          {["Home", "About", "Rooms", "Dining", "Meetings", "Gallery"].map((item) => (
            <a key={item} href="#" className="block text-sm uppercase tracking-widest text-gray-700">
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
