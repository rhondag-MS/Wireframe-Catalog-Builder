import { Phone, ChevronRight } from "lucide-react";

const courseStats = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yardage", value: "7,200" },
  { label: "Slope Rating", value: "138" },
  { label: "Course Rating", value: "74.5" },
];

const packages = [
  { name: "Twilight Special", price: "$89", period: "per person", features: ["18 holes after 3pm", "Cart included", "Range balls", "Locker room access"] },
  { name: "Stay & Play", price: "$249", period: "per person", features: ["One night deluxe room", "18 holes with cart", "Breakfast for two", "Pro shop discount"] },
  { name: "Golf Getaway", price: "$599", period: "per person", features: ["Two nights accommodation", "Two rounds of golf", "Daily breakfast", "60-min private lesson"] },
];

const amenities = [
  { title: "Pro Shop", description: "Latest equipment, apparel, and accessories from top brands. Expert club fitting available." },
  { title: "Practice Facility", description: "Full driving range, short game area, and putting green open daily from dawn to dusk." },
  { title: "Golf Lessons", description: "PGA-certified professionals offering private and group instruction for all skill levels." },
  { title: "The Greenside Grille", description: "Farm-to-table dining with panoramic course views. Craft cocktails and local wines." },
];

export default function MapleSignature() {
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

      <section className="relative w-full h-[550px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1440&h=640&fit=crop" alt="Golf course" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-white/70 text-xs uppercase tracking-[0.25em] mb-3">Championship Golf</p>
          <p className="text-white text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The Golf Experience</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#8B7355] mb-4">Our Course</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1a1a2e] mb-6">Where Every Round Tells a Story</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-6" />
          <p className="text-gray-600 leading-relaxed text-lg">
            Designed by Robert Trent Jones II, our championship 18-hole course stretches across
            7,200 yards of sculpted terrain. From the elevated tees of the front nine to the
            water-guarded greens of the back, every hole offers a unique challenge set against
            a backdrop of natural beauty.
          </p>
        </div>
      </section>

      <section className="py-10 px-4 bg-[#f8f6f3]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            {courseStats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-12 bg-[#1a1a2e]/15" />}
                <div className="text-center">
                  <p className="text-3xl text-[#1a1a2e]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{s.value}</p>
                  <p className="text-[10px] text-gray-500 tracking-[0.25em] uppercase mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 0 ? "text-[#1a1a2e] border-b-2 border-[#1a1a2e]" : "text-gray-400 hover:text-[#1a1a2e]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=600&fit=crop&q=80" alt="Golfer" className="w-full h-[400px] object-cover" />
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#8B7355] mb-2">Instruction</p>
            <h3 className="text-2xl font-serif font-bold text-[#1a1a2e] mb-4">Elevate Your Game</h3>
            <div className="w-12 h-px bg-[#8B7355] mb-4" />
            <p className="text-gray-600 leading-relaxed mb-6">
              Our team of PGA-certified professionals offers personalized instruction for golfers
              of every level. From beginners seeking solid fundamentals to seasoned players
              fine-tuning their competitive edge, we have a program designed for you.
            </p>
            <ul className="space-y-2 text-gray-600 text-sm mb-6">
              {["Private Lessons — $120/hour", "Group Clinics — $60/person", "Junior Academy — $200/week", "Playing Lessons — $180/round"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <ChevronRight className="w-3 h-3 text-[#8B7355]" />
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-block border-2 border-[#1a1a2e] text-[#1a1a2e] px-6 py-3 text-[12px] tracking-wider uppercase hover:bg-[#1a1a2e] hover:text-white transition">
              Book a Lesson
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#2C4A6E] text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-3">Golf Packages</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-12" />
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.name} className="border border-white/20 p-8">
                <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-3xl font-bold text-[#8B7355] mb-1">{pkg.price}</p>
                <p className="text-xs text-white/50 uppercase tracking-wider mb-6">{pkg.period}</p>
                <ul className="space-y-2 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="text-sm text-white/70 flex items-center gap-2">
                      <ChevronRight className="w-3 h-3 text-[#8B7355]" /> {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full border border-white/40 text-white py-2.5 text-[12px] tracking-wider uppercase hover:bg-white/10 transition">
                  Reserve Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center text-[#1a1a2e] mb-3">Amenities</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-12" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((a) => (
              <div key={a.title} className="text-center border border-gray-100 p-6">
                <h3 className="text-base font-semibold text-[#1a1a2e] mb-3 uppercase tracking-wide">{a.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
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
    </div>
  );
}