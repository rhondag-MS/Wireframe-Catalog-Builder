import { ArrowRight, ChevronDown, Facebook, Instagram, Youtube } from "lucide-react";

const milestones = [
  { year: "1985", event: "Hotel Madeup opens as a 24-room boutique inn" },
  { year: "1992", event: "First expansion adds spa facilities and Cedar Restaurant" },
  { year: "2005", event: "Complete renovation and expansion to 150 luxury rooms" },
  { year: "2018", event: "Awarded AAA Four Diamond designation" },
  { year: "2023", event: "Named to Condé Nast Top Hotels list" },
  { year: "2025", event: "TripAdvisor Travelers' Choice award recipient" },
];

const storyBlocks = [
  {
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&h=600&fit=crop&q=80",
    title: "The Beginning",
    description: "In 1985, two passionate hoteliers opened a small inn with a simple belief: that luxury hospitality should feel as warm and genuine as staying with family. That founding principle has guided every decision since.",
  },
  {
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&h=600&fit=crop&q=80",
    title: "The Transformation",
    description: "Our 2005 renovation was more than an expansion — it was a reimagination. Every space was redesigned to balance modern luxury with the intimate character our guests had come to love.",
  },
  {
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900&h=600&fit=crop&q=80",
    title: "The Legacy",
    description: "Today, as a AAA Four Diamond property, we carry forward the belief that hospitality is an art. Our team — many of whom have been with us for over a decade — embodies this commitment daily.",
  },
];

const values = [
  { title: "Simplicity", description: "We believe in removing the unnecessary to reveal what truly matters — genuine comfort and authentic connection." },
  { title: "Sustainability", description: "From locally sourced ingredients to energy-efficient systems, we're committed to responsible luxury." },
  { title: "Service", description: "Anticipating needs before they arise. Our team is trained to read the subtle cues that make service feel effortless." },
  { title: "Story", description: "Every guest brings their own story. Our role is to provide the perfect setting for new chapters to unfold." },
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
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop&q=80" alt="Hotel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-1/3 left-8 md:left-16">
          <p className="text-white text-xs tracking-[0.3em] uppercase mb-4">Since 1985</p>
          <h1 className="text-white text-3xl md:text-5xl uppercase tracking-wider leading-snug font-light">
            Our<br />Story
          </h1>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">Heritage</p>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-[1.15]">
                Four decades of crafting extraordinary experiences.
              </h2>
              <div className="w-16 h-px bg-[#C2703E] mb-8" />
              <p className="text-gray-500 leading-relaxed text-lg">
                What began as a modest 24-room inn has grown into one of the city's most
                celebrated luxury properties. Through every evolution, one thing has remained
                constant: our belief that true hospitality comes from the heart.
              </p>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&h=500&fit=crop&q=80" alt="Hotel lobby" className="w-full h-[450px] object-cover" />
              <div className="absolute -bottom-6 -left-6 bg-[#3D4A3A] text-white px-8 py-5">
                <p className="text-3xl font-light" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>40+</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/70">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {storyBlocks.map((block, i) => (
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
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 px-8" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="max-w-5xl mx-auto">
          <div className="w-12 h-px bg-[#3D4A3A]/30 mx-auto mb-10" />
          <h2 className="text-2xl md:text-3xl tracking-[0.15em] uppercase text-center text-[#3D4A3A] mb-16" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Our Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {values.map((v) => (
              <div key={v.title} className="text-center">
                <h3 className="text-sm font-bold text-[#3D4A3A] uppercase tracking-wider mb-3">{v.title}</h3>
                <p className="text-xs text-[#3D4A3A]/60 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-8">Timeline</p>
          <div className="space-y-4">
            {milestones.map((m) => (
              <div key={m.year} className="flex items-center justify-between py-4 border-b border-gray-100">
                <span className="text-2xl font-light text-[#C2703E] w-20">{m.year}</span>
                <span className="text-gray-900 flex-1 ml-8">{m.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-8">Leadership</p>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: "James Mitchell", role: "General Manager", bio: "25 years in luxury hospitality. Guest-first philosophy." },
              { name: "Sarah Chen", role: "Director of Operations", bio: "Former Four Seasons executive. Seamless experiences." },
              { name: "David Okafor", role: "Executive Chef", bio: "Michelin-starred background. Culinary artistry." },
            ].map((member) => (
              <div key={member.name}>
                <div className="w-20 h-20 bg-[#F5F0E8] rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-xl text-[#3D4A3A]/40 font-light">{member.name[0]}</span>
                </div>
                <h3 className="text-sm font-bold text-gray-900 text-center uppercase tracking-wider">{member.name}</h3>
                <p className="text-xs text-[#C2703E] text-center mt-1 mb-2">{member.role}</p>
                <p className="text-xs text-gray-500 text-center">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-[#e8e0d0]">
        <div className="max-w-4xl mx-auto grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#3D4A3A]/60 uppercase">Vision</p>
          </div>
          <div>
            <h2 className="text-3xl font-light text-[#3D4A3A] mb-4">The next chapter.</h2>
            <p className="text-[#3D4A3A]/60 leading-relaxed mb-6">
              As we look ahead, we're investing in sustainability, expanding our wellness programs,
              and deepening our roots in the local community. The story continues — and we invite
              you to be part of it.
            </p>
            <a href="#" className="inline-flex items-center gap-2 bg-[#C2703E] hover:bg-[#A85E33] text-white px-6 py-3 text-xs font-bold tracking-wider uppercase transition">
              Plan Your Stay <ArrowRight className="w-3.5 h-3.5" />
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
            Reservations: <a href="tel:1234567890" className="text-[#C2703E] hover:underline">123.456.7890</a>
            {" | "}
            Email: <a href="mailto:example@email.com" className="text-[#C2703E] hover:underline">example@email.com</a>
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