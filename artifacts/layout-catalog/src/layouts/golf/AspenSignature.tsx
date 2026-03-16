import { Phone, ArrowRight, Quote } from "lucide-react";
import GolfTabs from "../golf-shared/GolfTabs";
import GolfBallDivider from "../golf-shared/GolfBallDivider";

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
  { tagline: "Afternoon Escape", name: "Twilight Round", price: "$89", period: "per person" },
  { tagline: "Overnight Experience", name: "Stay & Play", price: "$249", period: "per person" },
  { tagline: "The Ultimate", name: "Golf Getaway", price: "$599", period: "per person" },
];

export default function AspenSignature() {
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
            <nav className="flex items-center gap-7 text-[12px] text-[#5C6660]" aria-label="Main navigation">
              {["Our Hotel", "Rooms", "Specials", "Meetings", "Weddings", "Explore Nearby", "Gallery"].map((item) => (
                <a key={item} href="#" className="hover:text-[#1B3022] transition">{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 text-[#5C6660]">
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-[13px]">888-666-1234</span>
            </div>
          </div>
        </div>
      </header>

      <section className="py-12 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-4">Championship Golf</p>
          <h1 className="text-5xl md:text-7xl text-[#1B3022] mb-6 leading-[1.1]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Course<br />Worth the Journey
          </h1>
          <GolfBallDivider />
          <p className="text-xs tracking-[0.3em] text-[#5C6660] uppercase mb-5 mt-3">18 Holes · Par 72</p>
          <p className="text-[#5C6660] text-lg max-w-xl mx-auto leading-relaxed italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            "Golf is the closest game to the game we call life."
          </p>
        </div>
      </section>

      <section className="px-8">
        <div className="max-w-7xl mx-auto">
          <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1400&h=600&fit=crop&q=80" alt="Golf course" className="w-full h-[50vh] object-cover" />
        </div>
      </section>

      <section className="py-4 px-8" style={{ backgroundColor: "#E5F1EE" }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            {courseDetails.map((d, i) => (
              <div key={d.label} className="flex items-center gap-8">
                {i > 0 && <div className="w-px h-10" style={{ backgroundColor: "#1B302215" }} />}
                <div className="text-center">
                  <p className="text-2xl text-[#1B3022]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{d.value}</p>
                  <p className="text-[10px] text-[#5C6660] tracking-[0.25em] uppercase mt-0.5">{d.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav className="border-b sticky top-[108px] z-40" style={{ backgroundColor: "#FAF9F6", borderColor: "#9BA19C30" }}>
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-10">
          <GolfTabs activeIndex={0} versionId="aspen" activeColor="#1B3022" inactiveColor="#9BA19C" />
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
                <span className="text-6xl font-bold text-[#4F7942]" style={{ fontFamily: "'Playfair Display', Georgia, serif", opacity: 0.3 }}>{ch.number}</span>
                <h2 className="text-3xl text-[#1B3022] mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{ch.title}</h2>
                <GolfBallDivider />
                <p className="text-[#5C6660] leading-relaxed text-lg mb-6 mt-4">{ch.body}</p>
                <a href="#" className="inline-flex items-center gap-2 text-[#4F7942] text-sm tracking-wider uppercase hover:text-[#1B3022] transition">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <div className="h-8" style={{ background: "linear-gradient(180deg, #E5F1EE, #FAF9F6)" }} />

      <section className="py-10 px-8" style={{ backgroundColor: "#FAF9F6" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-4">Play Your Way</p>
            <h2 className="text-3xl text-[#1B3022]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Golf Packages</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="p-8 relative text-center"
                style={{ backgroundColor: "#1B3022" }}
              >
                <p
                  className="text-xs tracking-[0.2em] uppercase mb-2"
                  style={{ color: "#4F7942" }}
                >
                  {pkg.tagline}
                </p>
                <h3
                  className="text-xl mb-3"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: "#FAF9F6",
                  }}
                >
                  {pkg.name}
                </h3>
                <p
                  className="text-3xl mb-1"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: "#E5F1EE",
                  }}
                >
                  {pkg.price}
                </p>
                <p className="text-xs mb-6" style={{ color: "#9BA19C" }}>
                  {pkg.period}
                </p>
                <a
                  href="#"
                  className="inline-block w-full text-center px-6 py-3 text-[12px] tracking-[0.2em] uppercase transition hover:opacity-90"
                  style={{
                    backgroundColor: "#4F7942",
                    color: "#FAF9F6",
                  }}
                >
                  Book Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8" style={{ background: "linear-gradient(180deg, #FAF9F6, #E5F1EE)" }} />

      <section className="py-10 px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <img src="https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=700&h=500&fit=crop&q=80" alt="Pro shop" className="w-full h-[350px] object-cover" />
          <div>
            <span className="text-6xl font-bold text-[#4F7942]" style={{ fontFamily: "'Playfair Display', Georgia, serif", opacity: 0.3 }}>04</span>
            <h2 className="text-3xl text-[#1B3022] mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The Pro Shop</h2>
            <GolfBallDivider />
            <p className="text-[#5C6660] leading-relaxed mb-6 mt-4">
              Our fully stocked pro shop carries the latest equipment, apparel, and accessories
              from top brands. Our knowledgeable staff can help with club fitting, regripping,
              and personalized recommendations to elevate your game.
            </p>
            <a href="#" className="inline-block text-[#FAF9F6] px-8 py-3 text-[12px] tracking-[0.2em] uppercase hover:opacity-90 transition" style={{ backgroundColor: "#4F7942" }}>
              Book a Tee Time
            </a>
          </div>
        </div>
      </section>

      <div className="h-8" style={{ background: "linear-gradient(180deg, #E5F1EE, #FAF9F6)" }} />

      <section className="py-10 px-8" style={{ backgroundColor: "#FAF9F6" }}>
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-10 h-10 text-[#5C6660] mx-auto mb-4" aria-hidden="true" style={{ opacity: 0.3 }} />
          <p className="text-xl italic text-[#1B3022] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            "The course at Hotel Escape is a hidden gem. Challenging yet fair, beautifully maintained,
            and the views from the back nine are simply breathtaking."
          </p>
          <p className="text-sm text-[#5C6660]">— Golf Digest, Regional Best</p>
        </div>
      </section>

      <div className="h-8" style={{ background: "linear-gradient(180deg, #FAF9F6, #1B3022)" }} />

      <footer className="pt-14 pb-0" style={{ backgroundColor: "#1B3022" }}>
        <div className="max-w-5xl mx-auto px-8">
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
                {[{abbr: "f", label: "Facebook"}, {abbr: "X", label: "Twitter"}, {abbr: "ig", label: "Instagram"}, {abbr: "P", label: "Pinterest"}, {abbr: "yt", label: "YouTube"}].map((s) => (
                  <a key={s.abbr} href="#" aria-label={s.label} className="w-8 h-8 rounded-full flex items-center justify-center transition hover:opacity-70" style={{ backgroundColor: "#4F794215", border: "1px solid #4F794220" }}>{s.abbr}</a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl italic text-[#FAF9F6] mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" aria-label="Name" className="flex-1 border text-sm py-2.5 px-3 focus:outline focus:outline-2 focus:outline-[#4F7942]" style={{ backgroundColor: "#FAF9F610", borderColor: "#9BA19C30", color: "#FAF9F6" }} />
                <input type="email" placeholder="EMAIL ADDRESS" aria-label="Email address" className="flex-1 border text-sm py-2.5 px-3 focus:outline focus:outline-2 focus:outline-[#4F7942]" style={{ backgroundColor: "#FAF9F610", borderColor: "#9BA19C30", color: "#FAF9F6" }} />
              </div>
              <button className="px-6 py-2 text-[12px] font-semibold tracking-wider transition" style={{ backgroundColor: "#4F7942", color: "#FAF9F6" }}>Submit</button>
            </div>
          </div>
        </div>
        <div className="border-t" style={{ borderColor: "#4F794220" }}>
          <div className="max-w-5xl mx-auto px-8 py-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-[#9BA19C] tracking-wider uppercase">
            {["Contact", "Press", "Blog", "FAQs", "Event Calendar", "Privacy Policy", "Accessibility", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-[#FAF9F6] transition">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
