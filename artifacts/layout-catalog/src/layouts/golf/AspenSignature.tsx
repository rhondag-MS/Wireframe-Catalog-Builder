import { Phone, ArrowRight, Quote } from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "The Course",
    body: "Nestled among rolling hills and ancient oaks, our championship 18-hole course offers a timeless golfing experience. Designed by acclaimed architect Robert Trent Jones II, the course weaves through 7,200 yards of pristine fairways, challenging water features, and meticulously maintained greens that reward precision and strategy.",
    image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "02",
    title: "Lessons & Clinics",
    body: "Whether you're picking up a club for the first time or refining your tournament game, our PGA-certified professionals offer personalized instruction tailored to your goals. Private lessons, group clinics, junior programs, and intensive multi-day schools are available year-round.",
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=600&fit=crop&q=80",
  },
  {
    number: "03",
    title: "The 19th Hole",
    body: "After your round, unwind at The Greenside Grille — our clubhouse restaurant offering farm-to-table cuisine, craft cocktails, and panoramic views of the 18th green. It's the perfect place to relive the day's highlights with friends and fellow golfers.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&q=80",
  },
];

const courseDetails = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yardage", value: "7,200" },
  { label: "Slope", value: "138" },
  { label: "Rating", value: "74.5" },
  { label: "Architect", value: "R.T. Jones II" },
];

const packages = [
  { name: "Twilight Round", price: "$89", description: "Play after 3pm with cart included. Perfect for a relaxed afternoon on the course." },
  { name: "Stay & Play", price: "$249", description: "One night accommodation plus 18 holes with cart. Breakfast included." },
  { name: "Golf Getaway", price: "$599", description: "Two nights, two rounds, daily breakfast, and a 60-minute lesson with our head pro." },
];

export default function AspenSignature() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <header className="bg-white sticky top-12 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="text-[#2C2418]">
            <span className="block text-[9px] tracking-[0.2em] text-[#C64A2C] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
            <span className="text-2xl tracking-wide uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Esc<span className="text-lg">A</span>pe
            </span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            <nav className="flex items-center gap-7 text-[12px] text-gray-600">
              {["Our Hotel", "Rooms", "Specials", "Meetings", "Weddings", "Explore Nearby", "Gallery"].map((item) => (
                <a key={item} href="#" className="hover:text-gray-900 transition">{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 text-gray-600">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">888-666-1234</span>
            </div>
          </div>
        </div>
      </header>

      <section className="py-12 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">Championship Golf</p>
          <h1 className="text-5xl md:text-7xl text-[#2C2418] mb-6 leading-[1.1]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Course<br />Worth the Journey
          </h1>
          <div className="flex items-center gap-4 justify-center mb-5">
            <div className="w-12 h-px bg-[#8B7355]" />
            <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase">18 Holes · Par 72</span>
            <div className="w-12 h-px bg-[#8B7355]" />
          </div>
          <p className="text-[#8B7355] text-lg max-w-xl mx-auto leading-relaxed italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            "Golf is the closest game to the game we call life."
          </p>
        </div>
      </section>

      <section className="px-8">
        <div className="max-w-7xl mx-auto">
          <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1400&h=600&fit=crop&q=80" alt="Golf course" className="w-full h-[50vh] object-cover" />
        </div>
      </section>

      <section className="py-4 px-8 bg-[#F5F0E8]">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            {courseDetails.map((d, i) => (
              <div key={d.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-10 bg-[#2C2418]/15" />}
                <div className="text-center">
                  <p className="text-2xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{d.value}</p>
                  <p className="text-[10px] text-[#8B7355] tracking-[0.25em] uppercase mt-0.5">{d.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b border-gray-200 bg-white sticky top-[108px] z-40">
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap ${i === 0 ? "text-[#2C2418] border-b-2 border-[#2C2418]" : "text-[#8B7355] hover:text-[#2C2418]"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      {chapters.map((ch, i) => (
        <section key={ch.number} className="py-10 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <img src={ch.image} alt={ch.title} className="w-full h-[450px] object-cover" />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-6xl font-bold text-[#E8E0D4]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{ch.number}</span>
                <h2 className="text-3xl text-[#2C2418] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{ch.title}</h2>
                <p className="text-[#8B7355] leading-relaxed text-lg mb-6">{ch.body}</p>
                <a href="#" className="inline-flex items-center gap-2 text-[#8B7355] text-sm tracking-wider uppercase hover:text-[#2C2418] transition">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <div className="h-8 bg-gradient-to-b from-[#FAF7F2] to-[#E8F0ED]" />

      <section className="py-10 px-8 bg-[#E8F0ED]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">Play Your Way</p>
            <h2 className="text-3xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Golf Packages</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.name} className="bg-white p-8">
                <h3 className="text-lg font-bold text-[#2C2418] mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{pkg.name}</h3>
                <p className="text-2xl text-[#8B7355] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{pkg.price}<span className="text-sm"> / person</span></p>
                <p className="text-sm text-[#5A6B5A] leading-relaxed mb-6">{pkg.description}</p>
                <a href="#" className="text-sm text-[#8B7355] tracking-wider uppercase hover:text-[#2C2418] transition inline-flex items-center gap-2">
                  Book Now <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#E8F0ED] to-[#FAF7F2]" />

      <section className="py-10 px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <img src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=700&h=500&fit=crop&q=80" alt="Pro shop" className="w-full h-[350px] object-cover" />
          <div>
            <span className="text-6xl font-bold text-[#E8E0D4]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>04</span>
            <h2 className="text-3xl text-[#2C2418] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The Pro Shop</h2>
            <p className="text-[#8B7355] leading-relaxed mb-6">
              Our fully stocked pro shop carries the latest equipment, apparel, and accessories
              from top brands. Our knowledgeable staff can help with club fitting, regripping,
              and personalized recommendations to elevate your game.
            </p>
            <a href="#" className="inline-block bg-[#E8A0A0] text-[#2C2418] border border-[#E8A0A0] px-8 py-3 text-[12px] tracking-[0.2em] uppercase hover:bg-[#d9898a] transition">
              Book a Tee Time
            </a>
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#FAF7F2] to-[#E8F0ED]" />

      <section className="py-10 px-8 bg-[#E8F0ED]">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-10 h-10 text-[#C5D5C5] mx-auto mb-4" />
          <p className="text-xl italic text-[#2C2418] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            "The course at Hotel Escape is a hidden gem. Challenging yet fair, beautifully maintained,
            and the views from the back nine are simply breathtaking."
          </p>
          <p className="text-sm text-[#8B7355]">— Golf Digest, Regional Best</p>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#E8F0ED] to-[#FAF7F2]" />

      <footer className="bg-[#E8A0A0] pt-14 pb-0">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="mb-6">
                <span className="block text-[9px] tracking-[0.2em] text-[#4A3728] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
                <span className="text-3xl text-[#2C2418]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
              </div>
              <p className="text-sm text-[#4A3728] leading-relaxed mb-4">
                322 Street Name, City, State 12345<br />
                Reservations: 123-456-789<br />
                Email: example@email.com
              </p>
              <div className="flex gap-4 text-[#4A3728] text-sm">
                {["f", "X", "ig", "P", "yt"].map((s) => (
                  <a key={s} href="#" className="hover:text-[#2C2418] transition">{s}</a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl italic text-[#2C2418] mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 bg-white/30 border border-[#4A3728]/30 text-[#2C2418] text-sm py-2.5 px-3 placeholder:text-[#4A3728]/60 outline-none" />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-white/30 border border-[#4A3728]/30 text-[#2C2418] text-sm py-2.5 px-3 placeholder:text-[#4A3728]/60 outline-none" />
              </div>
              <button className="bg-[#2C2418] text-white px-6 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#3D2E1E] transition">Submit</button>
            </div>
          </div>
        </div>
        <div className="border-t border-[#4A3728]/20">
          <div className="max-w-5xl mx-auto px-8 py-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-[#4A3728] tracking-wider uppercase">
            {["Contact", "Press", "Blog", "FAQs", "Event Calendar", "Privacy Policy", "Accessibility", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-[#2C2418] transition">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}