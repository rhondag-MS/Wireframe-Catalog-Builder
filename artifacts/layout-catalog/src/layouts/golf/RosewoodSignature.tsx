import { Phone, ArrowUpRight, Facebook, Twitter, Instagram } from "lucide-react";

const courseStats = [
  { label: "Holes", value: "18", color: "bg-green-50 border-green-100" },
  { label: "Par", value: "72", color: "bg-blue-50 border-blue-100" },
  { label: "Yardage", value: "7,200", color: "bg-orange-50 border-orange-100" },
  { label: "Slope", value: "138", color: "bg-purple-50 border-purple-100" },
  { label: "Rating", value: "74.5", color: "bg-rose-50 border-rose-100" },
];

const amenities = [
  { title: "Pro Shop", description: "Latest equipment, apparel, and expert club fitting from knowledgeable staff.", image: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=400&h=300&fit=crop&q=80" },
  { title: "Practice Range", description: "Full driving range, short game area, and putting greens open daily.", image: "https://images.unsplash.com/photo-1592919505780-303950717480?w=400&h=300&fit=crop&q=80" },
  { title: "Golf Lessons", description: "PGA-certified pros offering private and group instruction for all levels.", image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=400&h=300&fit=crop&q=80" },
];

const packages = [
  { name: "Twilight Round", price: "$89", features: ["18 holes after 3pm", "Cart included", "Range balls"] },
  { name: "Stay & Play", price: "$249", features: ["One night deluxe room", "18 holes with cart", "Breakfast for two"] },
  { name: "Golf Getaway", price: "$599", features: ["Two nights accommodation", "Two rounds of golf", "Private lesson"] },
];

const navLinks = ["Our Hotel", "Your Stay", "Dining", "Weddings & Groups", "Gallery", "Explore", "Specials"];

export default function RosewoodSignature() {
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

      <section className="px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[55vh]">
            <div className="col-span-2 row-span-2 relative overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=800&fit=crop&q=80" alt="Golf course" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Championship Golf</p>
                <h1 className="text-3xl font-bold text-white">The Golf Experience</h1>
              </div>
            </div>
            <div className="relative overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&h=400&fit=crop&q=80" alt="Golfer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="relative overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop" alt="Dining" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Where Every Round Tells a Story
          </h2>
          <p className="text-gray-500 leading-relaxed text-[15px]">
            Designed by Robert Trent Jones II, our championship 18-hole course stretches across
            7,200 yards of sculpted terrain. From elevated tees to water-guarded greens,
            every hole offers strategic challenge and natural beauty. Whether you're a scratch
            golfer or picking up the game, this is a course you'll want to play again and again.
          </p>
        </div>
      </section>

      <section className="px-6 py-8 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            {courseStats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-12 bg-gray-200" />}
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{s.value}</p>
                  <p className="text-[10px] text-gray-500 tracking-[0.25em] uppercase mt-1">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 flex items-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 0 ? "text-[#1B2A4A] border-b-2 border-[#8B6914]" : "text-gray-400 hover:text-[#1B2A4A]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Golf Amenities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {amenities.map((a) => (
              <div key={a.title} className="group bg-white border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{a.title}</h3>
                    <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition" />
                  </div>
                  <p className="text-sm text-gray-500">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Golf Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.name} className="bg-white p-6 border border-gray-100 hover:border-gray-300 transition">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-2xl font-bold text-[#8B6914] mb-4">{pkg.price}<span className="text-xs text-gray-500 font-normal"> / person</span></p>
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="text-sm text-gray-500 flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#8B6914] rounded-full" /> {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-[#4A5168] text-white py-2.5 text-sm font-semibold tracking-wider uppercase hover:bg-[#3D4459] transition">
                  Reserve Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-8">
          <div className="overflow-hidden">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop" alt="The 19th Hole" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">The 19th Hole</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                After your round, unwind at The Greenside Grille. Our clubhouse restaurant offers
                panoramic course views, farm-to-table cuisine, craft cocktails, and local wines.
                It's where great rounds become great stories.
              </p>
              <a href="#" className="inline-block bg-[#4A5168] text-white px-6 py-3 text-sm font-semibold tracking-wider uppercase hover:bg-[#3D4459] transition">
                Book a Tee Time
              </a>
            </div>
          </div>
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
    </div>
  );
}