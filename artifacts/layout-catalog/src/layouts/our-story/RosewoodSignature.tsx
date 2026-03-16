import { Phone, ArrowUpRight, Facebook, Twitter, Instagram } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=800&fit=crop&q=80",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop&q=80",
];

const milestones = [
  { year: "1985", title: "Grand Opening", detail: "Hotel Madeup opens as a boutique 24-room inn.", color: "bg-blue-50 border-blue-100" },
  { year: "1992", title: "First Expansion", detail: "Spa, restaurant, and expansion to 75 rooms.", color: "bg-emerald-50 border-emerald-100" },
  { year: "2005", title: "Renovation", detail: "Complete redesign. 150 luxury rooms and suites.", color: "bg-orange-50 border-orange-100" },
  { year: "2018", title: "Four Diamond", detail: "AAA Four Diamond designation earned.", color: "bg-purple-50 border-purple-100" },
  { year: "2025", title: "Top Honors", detail: "Travelers' Choice and Condé Nast recognition.", color: "bg-rose-50 border-rose-100" },
];

const teamMembers = [
  { name: "James Mitchell", role: "General Manager", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80", bio: "25 years in luxury hospitality. Guest-first philosophy." },
  { name: "Sarah Chen", role: "Director of Operations", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&q=80", bio: "Former Four Seasons executive. Seamless experiences." },
  { name: "David Okafor", role: "Executive Chef", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&q=80", bio: "Michelin-starred background. Culinary artistry." },
];

const values = [
  { title: "Heritage", description: "We honor our 40-year legacy while continually evolving to exceed modern expectations." },
  { title: "Excellence", description: "Every detail, from thread count to plating, is held to the highest standard." },
  { title: "Community", description: "Deep partnerships with local artisans, farmers, and cultural institutions enrich every stay." },
  { title: "Innovation", description: "Thoughtful technology and sustainable practices shape the future of luxury hospitality." },
  { title: "Warmth", description: "Behind every award is a team that genuinely cares about each guest's experience." },
  { title: "Sustainability", description: "From farm-to-table dining to energy efficiency, we're committed to responsible luxury." },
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
              <img src={heroImages[0]} alt="Hotel" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Since 1985</p>
                <h1 className="text-3xl font-bold text-white">Our Story</h1>
              </div>
            </div>
            <div className="relative overflow-hidden group">
              <img src={heroImages[1]} alt="Hotel feature" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="relative overflow-hidden group">
              <img src={heroImages[2]} alt="Hotel feature" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Four Decades of Extraordinary Hospitality
          </h2>
          <p className="text-gray-500 leading-relaxed text-[15px]">
            What began in 1985 as a modest 24-room inn has grown into one of the city's most celebrated
            luxury properties. Through every evolution — from our first spa to our complete renovation —
            one thing has remained constant: our belief that true hospitality comes from the heart.
            Today, as an award-winning AAA Four Diamond hotel, we continue writing new chapters in a
            story that belongs to every guest who walks through our doors.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Milestones</h2>
              <p className="text-sm text-gray-500 mt-1">Key moments in our journey</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {milestones.map((m) => (
              <div key={m.year} className={`p-5 text-center border ${m.color}`}>
                <p className="text-2xl font-bold text-gray-900 mb-2">{m.year}</p>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">{m.title}</h3>
                <p className="text-xs text-gray-500">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Our Values</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {values.map((v) => (
              <div key={v.title} className="bg-white px-4 py-4 border border-gray-100 hover:border-gray-300 transition">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">{v.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="group bg-white border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-72 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition" />
                  </div>
                  <p className="text-xs uppercase tracking-wider text-[#8B6914] mb-2">{member.role}</p>
                  <p className="text-sm text-gray-500">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-8">
          <div className="overflow-hidden">
            <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop" alt="Hotel today" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Looking Ahead</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Our story is far from over. We're investing in sustainable practices, expanding wellness
                offerings, and deepening ties with our local community. The next chapter promises to be
                our most exciting yet — and we'd love for you to be part of it.
              </p>
              <a href="#" className="inline-block bg-[#4A5168] text-white px-6 py-3 text-sm font-semibold tracking-wider uppercase hover:bg-[#3D4459] transition">
                Plan Your Visit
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
                  <p>Toll free: 888-664-2549</p>
                  <p>info@madeuphotel.com</p>
                </div>
                <div className="flex items-center gap-4 text-white/50">
                  <a href="#" className="hover:text-white transition"><Facebook className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-white transition"><Twitter className="w-4 h-4" /></a>
                  <a href="#" className="hover:text-white transition"><Instagram className="w-4 h-4" /></a>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Ready To Make Your Escape?</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="Name" className="bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/60 transition" />
                  <input type="email" placeholder="Email" className="bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/60 transition" />
                </div>
                <div className="space-y-2 mb-6">
                  <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer"><input type="checkbox" className="w-3.5 h-3.5 accent-white" /> I have read and agree to the <a href="#" className="underline hover:text-white">Privacy Policy</a></label>
                  <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer"><input type="checkbox" className="w-3.5 h-3.5 accent-white" /> Yes, I would like to receive emails with exclusive specials and offers</label>
                </div>
                <button className="border border-white text-white px-6 py-2.5 text-xs font-bold tracking-wider uppercase hover:bg-white hover:text-[#343A50] transition">Subscribe</button>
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
              <div className="flex items-center gap-6">
                <p className="text-[10px] text-white/30">&copy; 2025 Madeup Hotel, All Rights Reserved.</p>
                <nav className="flex items-center gap-4 text-[10px] text-white/40">
                  {["Accessibility", "Privacy Policy", "Sitemap"].map((link) => (
                    <a key={link} href="#" className="hover:text-white transition">{link}</a>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}