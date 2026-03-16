import { ArrowDown, Menu, Phone } from "lucide-react";

const timeline = [
  { year: "1985", title: "The Dream Begins", description: "A visionary couple opens Hotel Escape as an intimate 24-room inn, believing that luxury should feel like home." },
  { year: "1992", title: "Growing Ambition", description: "First major expansion adds a world-class spa and the acclaimed Cedar Restaurant, establishing our culinary reputation." },
  { year: "2005", title: "Transformation", description: "A complete renovation reimagines every space. The hotel expands to 150 rooms while preserving its intimate soul." },
  { year: "2018", title: "Four Diamond", description: "Earning AAA Four Diamond recognition validates decades of unwavering commitment to exceptional hospitality." },
  { year: "2025", title: "The Legacy Continues", description: "Named Travelers' Choice and Top Hotel, we continue pushing boundaries while staying true to our founding values." },
];

const storyImages = [
  { image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=1000&fit=crop&q=80", title: "Our Beginning", span: "row-span-2" },
  { image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop", title: "The Renovation" },
  { image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=500&fit=crop&q=80", title: "Modern Luxury" },
  { image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=1000&fit=crop", title: "Our Team", span: "row-span-2" },
  { image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=500&fit=crop&q=80", title: "The Suites" },
  { image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop&q=80", title: "Cedar Restaurant" },
];

const values = [
  { title: "Authenticity", description: "We believe luxury should never feel manufactured. Every experience is genuine, personal, and deeply considered." },
  { title: "Craftsmanship", description: "From architecture to amenities, we invest in quality that endures. Details matter more than scale." },
  { title: "Connection", description: "We foster meaningful connections — between guests and staff, between travelers and the local community." },
];

export default function MahoganySignature() {
  return (
    <div className="min-h-screen bg-[#FAF5ED]">
      <header className="fixed top-12 left-0 right-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Menu className="w-5 h-5 text-gray-700 cursor-pointer" />
            {["ROOMS", "SPECIALS", "GALLERY"].map((item) => (
              <a key={item} href="#" className="text-[13px] text-gray-700 tracking-wider hover:text-gray-900 transition">{item}</a>
            ))}
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <span className="block text-[9px] tracking-[0.25em] text-gray-500 uppercase">Hotel</span>
            <span className="text-2xl tracking-wide text-gray-800" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5 text-gray-600">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">123-456-7890</span>
            </div>
            <button className="bg-[#2D3B2D] text-white px-5 py-2 text-[12px] font-semibold tracking-wider uppercase hover:bg-[#243024] transition">
              Book Now
            </button>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-[#C4A86C] to-transparent" />
      </header>

      <section className="h-screen relative flex items-end">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop&q=80" alt="Hotel" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 pb-20 w-full">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6 text-white">
            Our<br />
            <span className="text-white/40">Story</span>
          </h1>
          <p className="text-white/60 text-lg max-w-md mb-8">Four decades of crafting extraordinary experiences.</p>
          <div className="flex items-center gap-2 text-white/40 animate-bounce">
            <ArrowDown className="w-5 h-5" />
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Born From a Dream
          </h2>
          <p className="text-[#5A6B5A] text-lg max-w-3xl mx-auto leading-relaxed">
            In 1985, two passionate hoteliers opened a small inn with a radical idea: that luxury hospitality
            could feel as warm and personal as staying with family. That philosophy has guided every decision since —
            from our award-winning restaurant to our commitment to sustainable practices. Today, Hotel Escape
            stands as a testament to what happens when you never compromise on genuine care.
          </p>
        </div>
      </section>

      <section className="px-4 pb-8 bg-[#2D3B2D] py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Through the Years</h2>
          <div className="grid grid-cols-3 gap-3 auto-rows-[250px]">
            {storyImages.map((item) => (
              <div key={item.title} className={`relative overflow-hidden group cursor-pointer border border-[#C4A86C]/30 ${item.span || ""}`}>
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white text-lg font-bold">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>What We Believe</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {values.map((v) => (
              <div key={v.title} className="text-center">
                <h3 className="text-xl font-bold mb-4 text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{v.title}</h3>
                <p className="text-[#5A6B5A] leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 px-8">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&h=600&fit=crop&q=80" alt="Hotel night" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#2D3B2D]/85" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-white text-center" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Milestones</h2>
          <div className="space-y-8">
            {timeline.map((m) => (
              <div key={m.year} className="flex items-start gap-8">
                <span className="text-3xl font-bold text-[#C4A86C] w-24 flex-shrink-0 text-right">{m.year}</span>
                <div className="border-l border-[#C4A86C]/40 pl-8">
                  <h3 className="text-xl font-bold text-white mb-2">{m.title}</h3>
                  <p className="text-white/60 leading-relaxed">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Our Leadership</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "James Mitchell", role: "General Manager", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80", bio: "25 years in luxury hospitality. James leads with a guest-first philosophy." },
              { name: "Sarah Chen", role: "Director of Operations", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&q=80", bio: "Former Four Seasons executive. Sarah ensures seamless guest experiences." },
              { name: "David Okafor", role: "Executive Chef", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&q=80", bio: "Culinary artist with Michelin-starred background. David crafts unforgettable dining." },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div className="border border-[#C4A86C]/30 p-1 mb-4 mx-auto w-36 h-36">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-lg font-bold text-[#2D3B2D]">{member.name}</h3>
                <p className="text-xs text-[#C4A86C] tracking-wider uppercase mb-2">{member.role}</p>
                <p className="text-sm text-[#5A6B5A]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#FAF5ED]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="border border-[#C4A86C]/30 p-2">
            <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&h=500&fit=crop" alt="Hotel today" className="w-full h-[380px] object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4 text-[#2D3B2D]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Looking Ahead</h2>
            <p className="text-[#5A6B5A] leading-relaxed mb-6">
              Our story is far from over. We are investing in sustainable practices, expanding our
              wellness offerings, and continually reimagining what it means to provide extraordinary
              hospitality. The next chapter promises to be our most exciting yet.
            </p>
            <a href="#" className="inline-block bg-[#2D3B2D] text-white px-6 py-3 text-[12px] font-semibold tracking-wider uppercase hover:bg-[#243024] transition">
              Plan Your Visit
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#2D3B2D] py-12 px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-10">
          <div className="md:w-1/3">
            <p className="text-white/90 text-xl italic leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Be The First To Know About Our Special Offers
            </p>
          </div>
          <div className="md:w-2/3">
            <div className="flex gap-3 mb-4">
              <input type="text" placeholder="Name" className="flex-1 bg-transparent border-b border-white/30 text-white/80 text-sm py-2 px-1 placeholder:text-white/30 outline-none focus:border-white/60" />
              <input type="email" placeholder="Email Address" className="flex-1 bg-transparent border-b border-white/30 text-white/80 text-sm py-2 px-1 placeholder:text-white/30 outline-none focus:border-white/60" />
              <button className="border border-white/60 text-white text-[11px] tracking-wider uppercase px-6 py-2 hover:bg-white/10 transition">Subscribe</button>
            </div>
            <div className="flex flex-col gap-2 text-[11px] text-white/50">
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-3.5 h-3.5 accent-white/50" /> I Have Read And Agree To The Privacy Policy</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-3.5 h-3.5 accent-white/50" /> Yes, I Would Like To Receive Emails With Exclusive Specials And Offers.</label>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#2D3B2D] pt-12 pb-6 px-8 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[1fr_1.2fr_1.2fr_0.8fr] gap-10 mb-12">
            <div>
              <span className="block text-[9px] tracking-[0.25em] text-white/50 uppercase">Hotel</span>
              <span className="text-3xl text-white/90" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Contacts</h4>
              <p className="text-sm text-white/50 leading-relaxed">310 W. 40th Street, New York, NY, 10018<br /><br />Direct: 646-609-5122<br />Toll Free: 888-664-2549<br />Info@EscapeHotel.Com</p>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Quick Links</h4>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-white/50">
                {["Rooms", "Contact Us", "Specials", "Blog", "Dining", "FAQs"].map((l) => (
                  <a key={l} href="#" className="hover:text-white transition">{l}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-wider uppercase text-white/70 mb-4">Social</h4>
              <div className="flex gap-4 text-white/50">
                <a href="#" className="hover:text-white transition text-sm">f</a>
                <a href="#" className="hover:text-white transition text-sm">X</a>
                <a href="#" className="hover:text-white transition text-sm">ig</a>
                <a href="#" className="hover:text-white transition text-sm">yt</a>
              </div>
            </div>
          </div>
          <div className="h-px bg-white/10 mb-6" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-white/30">
            <p>&copy; 2025 Hotel Escape, All Rights Reserved.</p>
            <div className="flex gap-6">
              {["Accessibility", "Privacy Policy", "Sitemap"].map((l) => (
                <a key={l} href="#" className="hover:text-white transition">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}