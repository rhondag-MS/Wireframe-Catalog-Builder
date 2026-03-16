import { Phone, ArrowRight, Check } from "lucide-react";
import GolfTabs from "../golf-shared/GolfTabs";

const TreeDecoration = ({ className = "", flip = false }: { className?: string; flip?: boolean }) => (
  <svg
    viewBox="0 0 100 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ transform: flip ? "scaleX(-1)" : undefined }}
  >
    <path d="M48 108 C48 108 47 95 47 88 C46 82 44 78 44 78" stroke="#4F7942" strokeWidth="1.2" opacity="0.15" strokeLinecap="round" />
    <path d="M52 108 C52 108 53 95 53 88 C54 82 56 78 56 78" stroke="#4F7942" strokeWidth="1.2" opacity="0.15" strokeLinecap="round" />
    <path d="M46 78 C46 78 42 72 38 68 C34 64 28 62 24 58 C18 52 16 46 18 42 C20 38 24 36 28 38 C30 39 32 42 34 45" stroke="#4F7942" strokeWidth="1.3" opacity="0.15" strokeLinecap="round" />
    <path d="M54 78 C54 78 58 72 62 68 C66 64 72 62 76 58 C82 52 84 46 82 42 C80 38 76 36 72 38 C70 39 68 42 66 45" stroke="#4F7942" strokeWidth="1.3" opacity="0.15" strokeLinecap="round" />
    <path d="M50 80 C50 80 50 70 50 62 C50 55 48 48 50 42 C52 36 50 28 50 22" stroke="#4F7942" strokeWidth="1.5" opacity="0.15" strokeLinecap="round" />
    <path d="M50 22 C42 18 32 16 26 20 C20 24 18 30 22 36 C14 32 8 36 6 42 C4 48 8 54 16 56 C12 58 10 64 14 68 C18 72 26 72 32 68" fill="#4F7942" opacity="0.1" />
    <path d="M50 22 C58 18 68 16 74 20 C80 24 82 30 78 36 C86 32 92 36 94 42 C96 48 92 54 84 56 C88 58 90 64 86 68 C82 72 74 72 68 68" fill="#4F7942" opacity="0.1" />
    <path d="M32 68 C36 72 42 74 50 72 C58 74 64 72 68 68 C72 64 70 56 66 52 C62 48 56 46 50 48 C44 46 38 48 34 52 C30 56 28 64 32 68Z" fill="#4F7942" opacity="0.1" />
    <path d="M50 14 C44 12 38 14 34 18 C30 22 30 28 34 32 C28 28 22 30 20 36 C18 42 22 48 30 48 C26 52 26 58 30 62 C34 66 40 66 44 64 C46 68 50 70 54 68 C58 70 62 68 64 64 C68 66 74 64 76 60 C80 56 78 50 74 48 C82 46 86 40 84 34 C82 28 76 26 72 28 C74 22 72 16 66 14 C60 12 54 14 50 18" stroke="#4F7942" strokeWidth="1" opacity="0.18" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M38 30 C40 34 44 36 48 34" stroke="#4F7942" strokeWidth="0.8" opacity="0.12" strokeLinecap="round" />
    <path d="M56 28 C58 32 62 34 66 32" stroke="#4F7942" strokeWidth="0.8" opacity="0.12" strokeLinecap="round" />
    <path d="M42 46 C44 50 48 52 52 50" stroke="#4F7942" strokeWidth="0.8" opacity="0.12" strokeLinecap="round" />
  </svg>
);

const TreeDivider = () => (
  <div className="flex items-center justify-center gap-4 my-2">
    <div className="h-px flex-1 max-w-[100px]" style={{ background: "linear-gradient(90deg, transparent, #4F794240)" }} />
    <svg viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-5">
      <path d="M19 35 C19 35 19 28 19 25 C18 22 17 20 17 20" stroke="#4F7942" strokeWidth="1" opacity="0.25" strokeLinecap="round" />
      <path d="M21 35 C21 35 21 28 21 25 C22 22 23 20 23 20" stroke="#4F7942" strokeWidth="1" opacity="0.25" strokeLinecap="round" />
      <path d="M20 20 C20 20 20 16 20 12" stroke="#4F7942" strokeWidth="1.2" opacity="0.25" strokeLinecap="round" />
      <path d="M20 6 C16 4 12 6 10 9 C8 12 10 16 14 17 C11 18 10 22 12 24 C14 26 18 26 20 24 C22 26 26 26 28 24 C30 22 29 18 26 17 C30 16 32 12 30 9 C28 6 24 4 20 6Z" fill="#4F7942" opacity="0.2" />
      <path d="M20 4 C16 2 12 4 10 8 C8 12 10 16 14 17 C10 18 8 22 10 25 C12 28 18 28 20 26 C22 28 28 28 30 25 C32 22 30 18 26 17 C30 16 32 12 30 8 C28 4 24 2 20 4Z" stroke="#4F7942" strokeWidth="0.8" opacity="0.25" strokeLinecap="round" fill="none" />
    </svg>
    <div className="h-px flex-1 max-w-[100px]" style={{ background: "linear-gradient(270deg, transparent, #4F794240)" }} />
  </div>
);

const golfPackages = [
  {
    tagline: "Afternoon Escape",
    title: "Twilight Round",
    price: "$89",
    period: "per person",
    description: "Play after 3pm with cart included. Perfect for a relaxed afternoon on the course. Enjoy the golden hour light across the fairways as you take in our championship layout at a leisurely pace.",
    features: ["18 holes after 3pm", "Cart included", "Complimentary range balls", "Clubhouse beverage credit"],
    image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=600&fit=crop&q=80",
  },
  {
    tagline: "Overnight Experience",
    title: "Stay & Play",
    price: "$249",
    period: "per person",
    description: "One night accommodation plus 18 holes with cart. Breakfast included. Wake up to views of the course, fuel up with a chef-prepared breakfast, and head straight to the first tee.",
    features: ["One night accommodation", "18 holes with cart", "Full breakfast buffet", "Access to practice facilities", "Late checkout available"],
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=600&fit=crop&q=80",
  },
  {
    tagline: "The Ultimate",
    title: "Golf Getaway",
    price: "$599",
    period: "per person",
    description: "Two nights, two rounds, daily breakfast, and a 60-minute lesson with our head pro. The complete golf experience for players looking to immerse themselves in everything Hotel Escape Golf has to offer.",
    features: ["Two nights accommodation", "Two rounds with cart", "Daily breakfast", "60-minute private lesson", "Pro shop credit ($50)", "Spa access included"],
    image: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=600&fit=crop&q=80",
  },
];

export default function AspenGolfPackages() {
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
            <nav className="flex items-center gap-7 text-[12px] text-[#9BA19C]">
              {["Our Hotel", "Rooms", "Specials", "Meetings", "Weddings", "Explore Nearby", "Gallery"].map((item) => (
                <a key={item} href="#" className="hover:text-[#1B3022] transition">{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 text-[#9BA19C]">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">888-666-1234</span>
            </div>
          </div>
        </div>
      </header>

      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1600&h=800&fit=crop&q=80"
          alt="Golf course"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #1B302240 0%, #1B302280 100%)" }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <TreeDecoration className="w-16 h-12 mx-auto mb-4 opacity-60" />
            <p className="text-[#E5F1EE] text-sm tracking-[0.3em] uppercase mb-3">Play Your Way</p>
            <h1 className="text-5xl md:text-6xl text-[#FAF9F6] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Golf Packages
            </h1>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px" style={{ backgroundColor: "#FAF9F640" }} />
              <span className="text-xs tracking-[0.3em] text-[#E5F1EE] uppercase">Curated Experiences · Unforgettable Rounds</span>
              <div className="w-12 h-px" style={{ backgroundColor: "#FAF9F640" }} />
            </div>
          </div>
        </div>
      </section>

      <nav className="border-b sticky top-[108px] z-40" style={{ backgroundColor: "#FAF9F6", borderColor: "#9BA19C30" }}>
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-10">
          <GolfTabs activeIndex={3} versionId="aspen" activeColor="#1B3022" inactiveColor="#9BA19C" />
        </div>
      </nav>

      <section className="py-16 px-8 relative">
        <TreeDecoration className="absolute top-6 left-6 w-20 h-16" />
        <TreeDecoration className="absolute top-6 right-6 w-20 h-16" flip />
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-4">Curated Experiences</p>
          <h2 className="text-3xl md:text-4xl text-[#1B3022] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            The Perfect Round Awaits
          </h2>
          <TreeDivider />
          <p className="text-[#9BA19C] text-lg leading-relaxed mt-6 max-w-2xl mx-auto">
            Whether you're looking for a quick twilight escape, an overnight golf retreat, or the ultimate
            multi-day getaway, our curated packages deliver an exceptional experience on and off the course.
          </p>
        </div>
      </section>

      {golfPackages.map((pkg, i) => (
        <section key={pkg.title} className="px-8 py-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-[450px] object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #1B302220, transparent 40%)" }} />
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-6xl font-bold text-[#4F7942]" style={{ fontFamily: "'Playfair Display', Georgia, serif", opacity: 0.3 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-2 mt-2">{pkg.tagline}</p>
                <h3 className="text-3xl text-[#1B3022] mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{pkg.title}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-2xl text-[#4F7942]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{pkg.price}</span>
                  <span className="text-sm text-[#9BA19C]">/ {pkg.period}</span>
                </div>
                <TreeDivider />
                <p className="text-[#9BA19C] leading-relaxed text-lg mb-6 mt-4">{pkg.description}</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#4F794215" }}>
                        <Check className="w-3 h-3" style={{ color: "#4F7942" }} />
                      </div>
                      <span className="text-sm text-[#1B3022]">{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="#" className="inline-flex items-center gap-2 text-[#4F7942] text-sm tracking-wider uppercase hover:text-[#1B3022] transition">
                  Book Now <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <div className="h-8" style={{ background: "linear-gradient(180deg, #E5F1EE, #FAF9F6)" }} />

      <section className="py-16 px-8 relative" style={{ backgroundColor: "#FAF9F6" }}>
        <TreeDecoration className="absolute bottom-6 left-6 w-16 h-12" />
        <TreeDecoration className="absolute bottom-6 right-6 w-16 h-12" flip />
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-4">Compare Packages</p>
          <h2 className="text-3xl text-[#1B3022] mb-8" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Choose Your Experience
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {golfPackages.map((pkg, i) => (
              <div
                key={pkg.title}
                className="p-8 relative"
                style={{
                  backgroundColor: i === 2 ? "#1B3022" : "#E5F1EE",
                  border: i === 2 ? "none" : "1px solid #9BA19C20",
                }}
              >
                {i === 2 && (
                  <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "linear-gradient(90deg, #4F7942, #9BA19C, #4F7942)" }} />
                )}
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
                    color: i === 2 ? "#FAF9F6" : "#1B3022",
                  }}
                >
                  {pkg.title}
                </h3>
                <p
                  className="text-3xl mb-1"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: i === 2 ? "#E5F1EE" : "#4F7942",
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
                    backgroundColor: i === 2 ? "#4F7942" : "#1B3022",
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

      <section className="relative py-20 px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1622819584099-e04ccb14e8a7?w=1600&h=800&fit=crop&q=80"
            alt="Golf course at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #1B3022C0 0%, #1B302290 50%, #1B302250 100%)" }} />
        </div>
        <div className="max-w-3xl mx-auto relative">
          <TreeDecoration className="w-14 h-10 mb-6 opacity-50" />
          <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-4">Ready to Play?</p>
          <h2 className="text-3xl md:text-4xl text-[#FAF9F6] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Book Your Golf Package Today
          </h2>
          <p className="text-[#E5F1EE] leading-relaxed mb-8 max-w-xl">
            Our concierge team is ready to help you plan the perfect golf experience. Contact us to
            customize any package or create a bespoke itinerary for your group.
          </p>
          <a
            href="#"
            className="inline-block px-8 py-3 text-[12px] tracking-[0.2em] uppercase transition hover:opacity-90"
            style={{ backgroundColor: "#4F7942", color: "#FAF9F6" }}
          >
            Get in Touch
          </a>
        </div>
      </section>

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
                {["f", "X", "ig", "P", "yt"].map((s) => (
                  <a key={s} href="#" className="w-8 h-8 rounded-full flex items-center justify-center transition hover:opacity-70" style={{ backgroundColor: "#4F794215", border: "1px solid #4F794220" }}>{s}</a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl italic text-[#FAF9F6] mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 border text-sm py-2.5 px-3 outline-none" style={{ backgroundColor: "#FAF9F610", borderColor: "#9BA19C30", color: "#FAF9F6" }} />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 border text-sm py-2.5 px-3 outline-none" style={{ backgroundColor: "#FAF9F610", borderColor: "#9BA19C30", color: "#FAF9F6" }} />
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
