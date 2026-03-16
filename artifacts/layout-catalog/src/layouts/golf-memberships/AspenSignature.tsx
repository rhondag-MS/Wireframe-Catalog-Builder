import { Phone, ArrowRight, Check } from "lucide-react";
import GolfTabs from "../golf-shared/GolfTabs";

const LeafDecoration = ({ className = "", flip = false }: { className?: string; flip?: boolean }) => (
  <svg
    viewBox="0 0 80 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ transform: flip ? "scaleX(-1)" : undefined }}
  >
    <path d="M40 55 C35 45 15 35 5 25 C0 20 2 12 8 10 C14 8 22 12 28 18 C32 22 36 28 38 35 C38 28 36 18 30 10 C27 6 28 2 32 1 C36 0 40 3 42 8 C46 16 45 28 42 35 C44 28 48 22 52 18 C58 12 66 8 72 10 C78 12 80 20 75 25 C65 35 45 45 40 55Z" fill="#4F7942" opacity="0.12" />
    <path d="M40 50 C36 42 20 34 12 26 C8 22 10 16 14 14 C18 12 24 15 29 20 C33 24 37 30 39 36 C39 30 37 20 32 13 C30 10 31 7 34 6 C37 5 40 7 41 11 C44 17 43 27 41 36 C43 30 46 24 50 20 C56 15 62 12 66 14 C70 16 72 22 68 26 C60 34 44 42 40 50Z" fill="#4F7942" opacity="0.08" />
  </svg>
);

const LeafDivider = () => (
  <div className="flex items-center justify-center gap-4 my-2">
    <div className="h-px flex-1 max-w-[100px]" style={{ background: "linear-gradient(90deg, transparent, #4F794240)" }} />
    <svg viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-4">
      <path d="M20 18 C17 12 8 8 3 5 C1 4 2 2 4 2 C6 2 10 4 14 7 C17 9 19 12 20 15 C21 12 23 9 26 7 C30 4 34 2 36 2 C38 2 39 4 37 5 C32 8 23 12 20 18Z" fill="#4F7942" opacity="0.25" />
    </svg>
    <div className="h-px flex-1 max-w-[100px]" style={{ background: "linear-gradient(270deg, transparent, #4F794240)" }} />
  </div>
);

const membershipTiers = [
  {
    tagline: "Individual Access",
    title: "The Fairway",
    price: "$2,500",
    period: "per year",
    description: "Perfect for the dedicated golfer seeking unlimited access to our championship course. Enjoy preferred tee times, complimentary range balls, and exclusive member events throughout the season.",
    features: ["Unlimited green fees", "Preferred tee time booking", "Complimentary driving range", "Member-only tournaments", "10% pro shop discount"],
    image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&h=600&fit=crop&q=80",
  },
  {
    tagline: "Couples & Family",
    title: "The Eagle",
    price: "$4,200",
    period: "per year",
    description: "Share the love of golf with your family. The Eagle membership includes access for two adults plus junior golfers under 18, with family-focused events and junior development programs.",
    features: ["Two adult memberships", "Junior golfers included", "Family golf clinics", "Guest passes (6 per year)", "15% pro shop & dining discount"],
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&h=600&fit=crop&q=80",
  },
  {
    tagline: "Premium Experience",
    title: "The Albatross",
    price: "$7,800",
    period: "per year",
    description: "Our most exclusive membership tier offers an unparalleled golf lifestyle. Enjoy priority access to everything our club has to offer, from private lessons with our head pro to VIP event seating and reciprocal club privileges.",
    features: ["All Eagle benefits", "Private monthly lessons", "VIP event access", "Reciprocal club privileges", "Complimentary cart & caddie", "Personal locker & storage"],
    image: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=800&h=600&fit=crop&q=80",
  },
];

export default function AspenGolfMemberships() {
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
          src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1600&h=800&fit=crop&q=80"
          alt="Golf course aerial view"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, #1B302240 0%, #1B302280 100%)" }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <LeafDecoration className="w-16 h-12 mx-auto mb-4 opacity-60" />
            <p className="text-[#E5F1EE] text-sm tracking-[0.3em] uppercase mb-3">Become a Member</p>
            <h1 className="text-5xl md:text-6xl text-[#FAF9F6] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Golf Memberships
            </h1>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-12 h-px" style={{ backgroundColor: "#FAF9F640" }} />
              <span className="text-xs tracking-[0.3em] text-[#E5F1EE] uppercase">Exclusive Access · Unlimited Play</span>
              <div className="w-12 h-px" style={{ backgroundColor: "#FAF9F640" }} />
            </div>
          </div>
        </div>
      </section>

      <nav className="border-b sticky top-[108px] z-40" style={{ backgroundColor: "#FAF9F6", borderColor: "#9BA19C30" }}>
        <div className="max-w-5xl mx-auto px-8 flex items-center gap-10">
          <GolfTabs activeIndex={2} versionId="aspen" activeColor="#1B3022" inactiveColor="#9BA19C" />
        </div>
      </nav>

      <section className="py-16 px-8 relative">
        <LeafDecoration className="absolute top-6 left-6 w-20 h-16" />
        <LeafDecoration className="absolute top-6 right-6 w-20 h-16" flip />
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-4">Why Join</p>
          <h2 className="text-3xl md:text-4xl text-[#1B3022] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            A Membership Worth Every Round
          </h2>
          <LeafDivider />
          <p className="text-[#9BA19C] text-lg leading-relaxed mt-6 max-w-2xl mx-auto">
            Join an exclusive community of golf enthusiasts who call Hotel Escape their home course.
            Our membership programs are designed to elevate your game and enrich your lifestyle with
            unmatched access, privileges, and camaraderie.
          </p>
        </div>
      </section>

      {membershipTiers.map((tier, i) => (
        <section key={tier.title} className="px-8 py-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative">
                  <img src={tier.image} alt={tier.title} className="w-full h-[450px] object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #1B302220, transparent 40%)" }} />
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-6xl font-bold text-[#4F7942]" style={{ fontFamily: "'Playfair Display', Georgia, serif", opacity: 0.3 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-2 mt-2">{tier.tagline}</p>
                <h3 className="text-3xl text-[#1B3022] mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{tier.title}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-2xl text-[#4F7942]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{tier.price}</span>
                  <span className="text-sm text-[#9BA19C]">/ {tier.period}</span>
                </div>
                <LeafDivider />
                <p className="text-[#9BA19C] leading-relaxed text-lg mb-6 mt-4">{tier.description}</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#4F794215" }}>
                        <Check className="w-3 h-3" style={{ color: "#4F7942" }} />
                      </div>
                      <span className="text-sm text-[#1B3022]">{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="#" className="inline-flex items-center gap-2 text-[#4F7942] text-sm tracking-wider uppercase hover:text-[#1B3022] transition">
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <div className="h-8" style={{ background: "linear-gradient(180deg, #E5F1EE, #FAF9F6)" }} />

      <section className="py-16 px-8 relative" style={{ backgroundColor: "#FAF9F6" }}>
        <LeafDecoration className="absolute bottom-6 left-6 w-16 h-12" />
        <LeafDecoration className="absolute bottom-6 right-6 w-16 h-12" flip />
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-4">Compare Memberships</p>
          <h2 className="text-3xl text-[#1B3022] mb-8" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Find Your Perfect Fit
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {membershipTiers.map((tier, i) => (
              <div
                key={tier.title}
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
                  style={{ color: i === 2 ? "#4F7942" : "#4F7942" }}
                >
                  {tier.tagline}
                </p>
                <h3
                  className="text-xl mb-3"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: i === 2 ? "#FAF9F6" : "#1B3022",
                  }}
                >
                  {tier.title}
                </h3>
                <p
                  className="text-3xl mb-1"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: i === 2 ? "#E5F1EE" : "#4F7942",
                  }}
                >
                  {tier.price}
                </p>
                <p className="text-xs mb-6" style={{ color: i === 2 ? "#9BA19C" : "#9BA19C" }}>
                  {tier.period}
                </p>
                <a
                  href="#"
                  className="inline-block w-full text-center px-6 py-3 text-[12px] tracking-[0.2em] uppercase transition hover:opacity-90"
                  style={{
                    backgroundColor: i === 2 ? "#4F7942" : "#1B3022",
                    color: "#FAF9F6",
                  }}
                >
                  Select Plan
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
            src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1600&h=800&fit=crop&q=80"
            alt="Golf course fairway"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #1B3022C0 0%, #1B302290 50%, #1B302250 100%)" }} />
        </div>
        <div className="max-w-3xl mx-auto relative">
          <LeafDecoration className="w-14 h-10 mb-6 opacity-50" />
          <p className="text-[#4F7942] text-sm tracking-[0.3em] uppercase mb-4">Ready to Join?</p>
          <h2 className="text-3xl md:text-4xl text-[#FAF9F6] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Begin Your Membership Journey Today
          </h2>
          <p className="text-[#E5F1EE] leading-relaxed mb-8 max-w-xl">
            Our membership team is ready to help you find the perfect plan. Schedule a private tour of
            our facilities and experience everything Hotel Escape Golf has to offer.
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
