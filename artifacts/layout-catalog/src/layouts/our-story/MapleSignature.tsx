import { Phone, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const storySlides = [
  { image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80", title: "The Beginning", subtitle: "Founded 1985", description: "What began as a modest inn with just 24 rooms has grown into one of the city's most beloved luxury properties. Our founders believed that true hospitality comes from the heart." },
  { image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=80", title: "A New Era", subtitle: "Renovated 2005", description: "A complete transformation brought modern luxury to our historic property while preserving the warm, intimate character our guests had come to cherish." },
  { image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=500&fit=crop&q=80", title: "Today & Beyond", subtitle: "Award-Winning", description: "Now a AAA Four Diamond property, we continue to set the standard for personalized hospitality. Every day is an opportunity to create extraordinary experiences." },
];

const milestones = [
  { year: "1985", title: "Doors Open", detail: "Hotel Escape opens as a 24-room boutique inn in the heart of the city." },
  { year: "1992", title: "First Expansion", detail: "Added spa facilities, restaurant, and expanded to 75 rooms." },
  { year: "2005", title: "Grand Renovation", detail: "Complete property transformation. Expanded to 150 luxury rooms and suites." },
  { year: "2018", title: "Four Diamond", detail: "Earned AAA Four Diamond designation for exceptional service and amenities." },
  { year: "2025", title: "Travelers' Choice", detail: "Honored with TripAdvisor Travelers' Choice and Condé Nast Top Hotels." },
];

const teamMembers = [
  { name: "James Mitchell", role: "General Manager", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&q=80", bio: "25 years in luxury hospitality. James leads with a guest-first philosophy." },
  { name: "Sarah Chen", role: "Director of Operations", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&q=80", bio: "Former Four Seasons executive. Sarah ensures seamless guest experiences." },
  { name: "David Okafor", role: "Executive Chef", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&q=80", bio: "Culinary artist with Michelin-starred background. David crafts unforgettable dining." },
];

const values = [
  { title: "Excellence", description: "We pursue the highest standards in every detail, from turndown service to culinary artistry." },
  { title: "Integrity", description: "Honest, transparent, and reliable — these principles guide every interaction." },
  { title: "Innovation", description: "We embrace thoughtful innovation that enhances the guest experience while honoring tradition." },
  { title: "Community", description: "Deeply rooted in our city, we support local artisans, farmers, and cultural institutions." },
];

export default function MapleSignature() {
  const [current, setCurrent] = useState(0);
  const slide = storySlides[current];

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
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1440&h=640&fit=crop" alt="Hotel exterior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-white/70 text-xs uppercase tracking-[0.25em] mb-3">Since 1985</p>
          <p className="text-white text-3xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Our Story</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#8B7355] mb-4">Our Heritage</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1a1a2e] mb-6">Four Decades of Exceptional Hospitality</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-6" />
          <p className="text-gray-600 leading-relaxed text-lg">
            For over 40 years, Hotel Escape has been more than a place to stay — it's been a destination
            where memories are made, celebrations are honored, and every guest becomes part of our story.
            From our humble beginnings to our current status as an award-winning luxury property,
            our commitment to genuine hospitality has never wavered.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="relative overflow-hidden aspect-[4/3]">
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#8B7355] mb-2">{slide.subtitle}</p>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#1a1a2e] mb-4">{slide.title}</h3>
              <div className="w-12 h-px bg-[#8B7355] mb-4" />
              <p className="text-gray-600 leading-relaxed mb-6">{slide.description}</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setCurrent((c) => (c === 0 ? storySlides.length - 1 : c - 1))} className="w-10 h-10 border-2 border-[#1a1a2e] flex items-center justify-center hover:bg-[#1a1a2e] hover:text-white transition">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm text-gray-500 font-serif">{current + 1} / {storySlides.length}</span>
                <button onClick={() => setCurrent((c) => (c === storySlides.length - 1 ? 0 : c + 1))} className="w-10 h-10 border-2 border-[#1a1a2e] flex items-center justify-center hover:bg-[#1a1a2e] hover:text-white transition">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#f8f6f3]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center text-[#1a1a2e] mb-3">Our Values</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center bg-white p-8 border border-gray-100">
                <h3 className="text-base font-semibold text-[#1a1a2e] mb-3 uppercase tracking-wide">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#2C4A6E] text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-3">Our Journey</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-12" />
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex items-start gap-8">
                <div className="w-20 flex-shrink-0 text-right">
                  <span className="text-2xl font-bold text-[#8B7355]">{m.year}</span>
                </div>
                <div className="flex-1 pb-8 border-l-2 border-white/20 pl-8 relative">
                  <div className="absolute left-[-5px] top-2 w-2 h-2 bg-[#8B7355] rounded-full" />
                  <h3 className="text-lg font-semibold mb-1">{m.title}</h3>
                  <p className="text-white/70 text-sm">{m.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#f8f6f3]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold text-[#1a1a2e] mb-3">Looking Ahead</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-8" />
          <p className="text-gray-600 leading-relaxed text-lg mb-8">
            Our story is far from over. We are investing in sustainable practices, expanding our wellness
            offerings, and continually reimagining what it means to provide extraordinary hospitality.
            The next chapter promises to be our most exciting yet — and we invite you to be part of it.
          </p>
          <a href="#" className="inline-block border-2 border-[#1a1a2e] text-[#1a1a2e] px-8 py-3 text-[12px] tracking-wider uppercase hover:bg-[#1a1a2e] hover:text-white transition">
            Plan Your Visit
          </a>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center text-[#1a1a2e] mb-3">Our Leadership</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-12" />
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <img src={member.image} alt={member.name} className="w-40 h-40 object-cover rounded-full mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-[#1a1a2e]">{member.name}</h3>
                <p className="text-xs uppercase tracking-[0.15em] text-[#8B7355] mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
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
                <p className="text-lg font-bold mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Logo</p>
                <h3 className="text-xl font-bold tracking-wide uppercase mb-6">Sign Up For Exclusive News</h3>
                <div className="flex gap-2 mb-3">
                  <input type="email" placeholder="Enter your email" className="flex-1 bg-white/20 border border-white/30 text-white text-sm py-2.5 px-3 placeholder:text-white/60 outline-none focus:border-white/50" />
                  <button className="bg-white/20 border border-white/30 text-white px-4 py-2.5 text-[12px] tracking-wider hover:bg-white/30 transition">Subscribe</button>
                </div>
                <p className="text-[10px] text-white/50 leading-relaxed">By subscribing you agree to our <a href="#" className="underline">Privacy Policy</a>.</p>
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
                  {[{ name: "Facebook", icon: "f" }, { name: "Instagram", icon: "ig" }, { name: "Twitter", icon: "X" }, { name: "Youtube", icon: "yt" }].map((s) => (
                    <a key={s.name} href="#" className="flex items-center gap-3 text-sm text-white/70 hover:text-white transition">
                      <span className="w-6 h-6 border border-white/30 rounded-full flex items-center justify-center text-[10px]">{s.icon}</span>
                      {s.name}
                    </a>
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