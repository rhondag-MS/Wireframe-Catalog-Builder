import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ArrowRight, Users, CreditCard, Calendar, Headphones } from "lucide-react";

const departments = [
  { icon: Phone, name: "Front Desk", phone: "123-456-7890", hours: "24 hours", description: "For check-in, check-out, and general inquiries." },
  { icon: CreditCard, name: "Reservations", phone: "888-666-1234", hours: "7:00 AM – 10:00 PM", description: "Book your stay or modify existing reservations." },
  { icon: Calendar, name: "Events & Weddings", phone: "123-456-7891", hours: "9:00 AM – 6:00 PM", description: "Plan your perfect event or celebration with us." },
  { icon: Users, name: "Group Sales", phone: "123-456-7892", hours: "9:00 AM – 5:00 PM", description: "Corporate travel, group bookings, and partnerships." },
  { icon: Headphones, name: "Guest Services", phone: "123-456-7893", hours: "6:00 AM – 11:00 PM", description: "Concierge, valet, luggage assistance, and more." },
];

const directions = [
  { from: "San Jose Airport (SJC)", detail: "15 minutes via CA-87 N. Take the Santa Clara Street exit, turn right. Hotel is on the left after 2 blocks." },
  { from: "San Francisco Airport (SFO)", detail: "45 minutes via US-101 S. Follow signs to Downtown San Jose, exit at 1st Street. Hotel is 3 blocks south." },
  { from: "Downtown Caltrain Station", detail: "5-minute walk. Head east on Santa Clara Street. Hotel is on the corner of 3rd and Santa Clara." },
];

export default function AspenSignature() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  return (
    <div className="min-h-screen bg-[#FBF9F6]">
      <header className="bg-white sticky top-12 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="text-[#2C2418]">
            <span className="block text-[9px] tracking-[0.2em] text-[#E5989B] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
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
          <p className="text-[#8B7355] text-sm tracking-[0.3em] uppercase mb-4">Get in Touch</p>
          <h1 className="text-5xl md:text-7xl text-[#2C2418] mb-6 leading-[1.1]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            We'd Love to<br />Hear From You
          </h1>
          <div className="flex items-center gap-4 justify-center mb-5">
            <div className="w-12 h-px bg-[#8B7355]" />
            <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase">Contact & Location</span>
            <div className="w-12 h-px bg-[#8B7355]" />
          </div>
          <p className="text-[#8B7355] text-lg max-w-xl mx-auto leading-relaxed italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            "Every question deserves a thoughtful answer. Every guest, a warm welcome."
          </p>
        </div>
      </section>

      <section className="px-8">
        <div className="max-w-7xl mx-auto">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&h=500&fit=crop&q=80" alt="Hotel exterior" className="w-full h-[40vh] object-cover" />
        </div>
      </section>

      <section className="py-10 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-6xl font-bold text-[#FFCDB2]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>01</span>
              <h2 className="text-3xl text-[#2C2418] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Find Us</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#8B7355] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-[#2C2418] font-medium mb-1">Address</p>
                    <p className="text-[#8B7355]">322 Street Name<br />San Jose, CA 95113</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#8B7355] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-[#2C2418] font-medium mb-1">Phone</p>
                    <p className="text-[#8B7355]">Reservations: 888-666-1234<br />Direct: 123-456-7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#8B7355] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-[#2C2418] font-medium mb-1">Email</p>
                    <p className="text-[#8B7355]">info@escapehotel.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#8B7355] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-[#2C2418] font-medium mb-1">Hours</p>
                    <p className="text-[#8B7355]">Front Desk: 24 hours<br />Check-in: 3:00 PM | Check-out: 11:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#FFCDB2]/30 h-[400px] flex items-center justify-center border border-[#FFCDB2]">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-[#8B7355] mx-auto mb-4" />
                <p className="text-[#8B7355] text-sm tracking-wider uppercase">Interactive Map</p>
                <p className="text-[#8B7355]/60 text-xs mt-1">322 Street Name, San Jose, CA 95113</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#FBF9F6] to-[#E0EDEA]" />

      <section className="py-10 px-8 bg-[#E0EDEA]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-6xl font-bold text-[#E0EDEA]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>02</span>
            <h2 className="text-3xl text-[#2C2418] mt-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Department Directory</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <div key={dept.name} className="bg-white/60 p-6 border border-[#FFCDB2]/50">
                <dept.icon className="w-5 h-5 text-[#8B7355] mb-3" />
                <h3 className="text-lg text-[#2C2418] mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{dept.name}</h3>
                <p className="text-sm text-[#8B7355] mb-2">{dept.description}</p>
                <p className="text-sm text-[#2C2418] font-medium">{dept.phone}</p>
                <p className="text-xs text-[#8B7355] mt-1">{dept.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-8 bg-gradient-to-b from-[#E0EDEA] to-[#FBF9F6]" />

      <section className="py-10 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-6xl font-bold text-[#FFCDB2]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>03</span>
              <h2 className="text-3xl text-[#2C2418] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Send a Message</h2>
              <p className="text-[#8B7355] mb-8 leading-relaxed">
                Whether you're planning your stay or have a special request, we're here to help. Fill out the form below and our team will respond within 24 hours.
              </p>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-transparent border-b border-[#FFCDB2] text-[#2C2418] text-sm py-3 px-1 placeholder:text-[#8B7355]/50 outline-none focus:border-[#8B7355] transition"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-transparent border-b border-[#FFCDB2] text-[#2C2418] text-sm py-3 px-1 placeholder:text-[#8B7355]/50 outline-none focus:border-[#8B7355] transition"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-transparent border-b border-[#FFCDB2] text-[#2C2418] text-sm py-3 px-1 placeholder:text-[#8B7355]/50 outline-none focus:border-[#8B7355] transition"
                  />
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="bg-transparent border-b border-[#FFCDB2] text-[#2C2418] text-sm py-3 px-1 outline-none focus:border-[#8B7355] transition"
                  >
                    <option value="">Select Subject</option>
                    <option value="reservations">Reservations</option>
                    <option value="events">Events & Weddings</option>
                    <option value="groups">Group Sales</option>
                    <option value="feedback">Guest Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border-b border-[#FFCDB2] text-[#2C2418] text-sm py-3 px-1 placeholder:text-[#8B7355]/50 outline-none focus:border-[#8B7355] transition resize-none"
                />
                <button className="inline-flex items-center gap-2 bg-[#E5989B] text-[#2C2418] px-8 py-3 text-[12px] tracking-[0.2em] uppercase hover:bg-[#FFB4A2] transition">
                  <Send className="w-3.5 h-3.5" /> Send Message
                </button>
              </form>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&h=500&fit=crop&q=80" alt="Hotel lobby" className="w-full h-[350px] object-cover mb-8" />
              <div className="bg-[#E0EDEA] p-8">
                <h3 className="text-xl text-[#2C2418] mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Getting Here</h3>
                {directions.map((d) => (
                  <div key={d.from} className="mb-4 last:mb-0">
                    <p className="text-sm font-medium text-[#2C2418] mb-1">{d.from}</p>
                    <p className="text-xs text-[#8B7355] leading-relaxed">{d.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#E5989B] pt-14 pb-0">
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
                <a href="#" className="hover:text-[#2C2418] transition">f</a>
                <a href="#" className="hover:text-[#2C2418] transition">X</a>
                <a href="#" className="hover:text-[#2C2418] transition">
                  <svg className="w-4 h-4 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </a>
                <a href="#" className="hover:text-[#2C2418] transition">P</a>
                <a href="#" className="hover:text-[#2C2418] transition">
                  <svg className="w-4 h-4 inline" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 3.993L9 16z" /></svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl italic text-[#2C2418] mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 bg-white/30 border border-[#4A3728]/30 text-[#2C2418] text-sm py-2.5 px-3 placeholder:text-[#4A3728]/60 outline-none focus:border-[#4A3728]/60" />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-white/30 border border-[#4A3728]/30 text-[#2C2418] text-sm py-2.5 px-3 placeholder:text-[#4A3728]/60 outline-none focus:border-[#4A3728]/60" />
              </div>
              <div className="flex flex-col gap-2 text-[11px] text-[#4A3728] mb-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-3.5 h-3.5" />
                  I Have Read And Agree To The Privacy Policy
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-3.5 h-3.5" />
                  Yes, I Would Like To Receive Emails With Exclusive Specials And Offers.
                </label>
              </div>
              <div className="flex items-center justify-between">
                <button className="bg-[#2C2418] text-white px-6 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#3D2E1E] transition">
                  Submit
                </button>
                <a href="#" className="text-[11px] text-[#4A3728] flex items-center gap-1 hover:text-[#2C2418] transition">
                  Get Notifications 🔔
                </a>
              </div>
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