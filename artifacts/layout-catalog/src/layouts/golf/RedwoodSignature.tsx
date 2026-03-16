import { ArrowRight, ChevronDown, Facebook, Instagram, Youtube } from "lucide-react";

const courseStats = [
  { label: "Holes", value: "18" },
  { label: "Par", value: "72" },
  { label: "Yards", value: "7,200" },
  { label: "Slope", value: "138" },
];

const features = [
  {
    image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=900&h=600&fit=crop&q=80",
    title: "The Championship Course",
    description: "Designed by Robert Trent Jones II, our 7,200-yard layout is a masterclass in strategic design. Rolling fairways, sculpted bunkers, and water features on 12 holes create a round that challenges and rewards in equal measure.",
  },
  {
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=900&h=600&fit=crop&q=80",
    title: "Expert Instruction",
    description: "Our PGA-certified professionals offer personalized coaching for every skill level. From swing analysis to course management, private lessons and group clinics are designed to measurably improve your game.",
  },
  {
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=600&fit=crop&q=80",
    title: "The Greenside Grille",
    description: "Overlooking the 18th green, our clubhouse restaurant serves farm-to-table cuisine, craft cocktails, and local wines. The perfect place to relive the day's best shots with friends.",
  },
];

const packages = [
  { name: "Twilight Round", price: "$89", detail: "18 holes after 3pm. Cart and range balls included." },
  { name: "Stay & Play", price: "$249", detail: "One night accommodation, 18 holes with cart, breakfast." },
  { name: "Golf Getaway", price: "$599", detail: "Two nights, two rounds, breakfast, and private lesson." },
];

export default function RedwoodSignature() {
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

      <section className="h-screen relative">
        <img src="https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1600&h=900&fit=crop&q=80" alt="Golf course" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-1/3 left-8 md:left-16">
          <p className="text-white text-xs tracking-[0.3em] uppercase mb-4">Championship Golf</p>
          <h1 className="text-white text-3xl md:text-5xl uppercase tracking-wider leading-snug font-light">
            The Golf<br />Experience
          </h1>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">Our Course</p>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-[1.15]">
                7,200 yards of strategic perfection.
              </h2>
              <div className="w-16 h-px bg-[#C2703E] mb-8" />
              <p className="text-gray-500 leading-relaxed text-lg">
                Our championship course weaves through rolling terrain, ancient oaks, and
                crystalline water features. Every hole tells a story — from the dramatic
                par-3 island green to the risk-reward par-5 finisher.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {courseStats.map((s) => (
                <div key={s.label} className="text-center py-8 bg-[#F5F0E8]">
                  <p className="text-3xl font-light text-[#3D4A3A]">{s.value}</p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#3D4A3A]/60 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <nav className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-8 flex items-center justify-center gap-10">
          {["Overview", "Golf Course", "Golf Memberships", "Golf Packages", "Tournaments", "Book a Tee Time"].map((tab, i) => (
            <a key={tab} href="#" className={`py-4 text-[11px] tracking-[0.2em] uppercase transition whitespace-nowrap ${i === 0 ? "text-gray-900 border-b-2 border-[#C2703E]" : "text-gray-400 hover:text-gray-900"}`}>
              {tab}
            </a>
          ))}
        </div>
      </nav>

      {features.map((block, i) => (
        <section key={block.title} className="py-0">
          <div className="grid lg:grid-cols-2">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <img src={block.image} alt={block.title} className="w-full h-[70vh] object-cover" />
            </div>
            <div className={`flex items-center px-8 lg:px-20 py-20 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <div>
                <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-4">0{i + 1}</p>
                <h3 className="text-3xl font-light text-gray-900 mb-6">{block.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-8">{block.description}</p>
                <a href="#" className="text-xs tracking-[0.2em] uppercase text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-600 transition inline-flex items-center gap-2">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 px-8 bg-[#F5F0E8]">
        <div className="max-w-5xl mx-auto">
          <div className="w-12 h-px bg-[#3D4A3A]/30 mx-auto mb-10" />
          <h2 className="text-2xl md:text-3xl tracking-[0.15em] uppercase text-center text-[#3D4A3A] mb-16" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Golf Packages</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.name} className="bg-white p-8 text-center">
                <h3 className="text-sm font-bold text-[#3D4A3A] uppercase tracking-wider mb-3">{pkg.name}</h3>
                <p className="text-3xl font-light text-[#C2703E] mb-4">{pkg.price}</p>
                <p className="text-xs text-[#3D4A3A]/60 leading-relaxed mb-6">{pkg.detail}</p>
                <a href="#" className="inline-flex items-center gap-2 bg-[#C2703E] hover:bg-[#A85E33] text-white px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition">
                  Reserve <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#e8e0d0]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#3D4A3A]/60 uppercase">Pro Shop</p>
          </div>
          <div>
            <h2 className="text-3xl font-light text-[#3D4A3A] mb-4">Everything you need.</h2>
            <p className="text-[#3D4A3A]/60 leading-relaxed mb-6">
              Our fully stocked pro shop carries the latest equipment, apparel, and accessories
              from top brands. Expert club fitting, regripping, and personalized recommendations
              from our knowledgeable staff.
            </p>
            <a href="#" className="inline-flex items-center gap-2 bg-[#C2703E] hover:bg-[#A85E33] text-white px-6 py-3 text-xs font-bold tracking-wider uppercase transition">
              Book a Tee Time <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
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
    </div>
  );
}