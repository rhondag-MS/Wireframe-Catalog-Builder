import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ArrowRight, Bell, Users, CreditCard, Calendar, Headphones } from "lucide-react";

const departments = [
  { icon: Phone, name: "Front Desk", phone: "123-456-7890", hours: "24 hours", description: "Check-in, check-out, and general inquiries." },
  { icon: CreditCard, name: "Reservations", phone: "888-666-1234", hours: "7:00 AM – 10:00 PM", description: "New bookings and reservation changes." },
  { icon: Calendar, name: "Events & Weddings", phone: "123-456-7891", hours: "9:00 AM – 6:00 PM", description: "Planning meetings, celebrations, and events." },
  { icon: Users, name: "Group Sales", phone: "123-456-7892", hours: "9:00 AM – 5:00 PM", description: "Corporate and group travel coordination." },
  { icon: Headphones, name: "Concierge", phone: "123-456-7893", hours: "6:00 AM – 11:00 PM", description: "Local tips, dining reservations, and more." },
];

const transportation = [
  { mode: "From Airport", detail: "20 minutes via taxi or rideshare. Follow highway signs to Downtown, exit at Main Street." },
  { mode: "By Train", detail: "5-minute walk from Central Station. Head east on Main Street, hotel is on the right." },
  { mode: "Parking", detail: "Valet parking available ($45/day). Self-park at adjacent garage ($35/day). EV charging on-site." },
];

export default function WalnutSignature() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-[#3B4A2C] sticky top-[48px] z-50">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="text-white">
            <span className="block text-[9px] tracking-[0.2em] uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
            <span className="text-2xl tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Esc<span className="text-lg">a</span>pe
            </span>
          </div>
          <div className="hidden md:flex items-center gap-7">
            <nav className="flex items-center gap-7 text-[12px] text-white/90 tracking-wider uppercase">
              {["Accommodations", "Offers", "Gallery", "Dining", "Go Local", "Groups", "Our Hotel"].map((item) => (
                <a key={item} href="#" className="hover:text-white transition">{item}</a>
              ))}
            </nav>
            <div className="flex items-center gap-1.5 text-white/90">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">123-456-7890</span>
            </div>
            <button className="bg-[#C64A2C] text-white px-5 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#B5432A] transition">
              Book Your Stay
            </button>
          </div>
        </div>
      </header>

      <section className="relative w-full h-[60vh]">
        <img
          src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&h=900&fit=crop&q=80"
          alt="Hotel at night"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-amber-300 text-sm tracking-[0.3em] uppercase mb-3">GET IN TOUCH</p>
          <h2 className="text-white text-3xl md:text-5xl font-light tracking-wide uppercase">CONTACT & LOCATION</h2>
        </div>
      </section>

      <section className="bg-[#F5F2ED] pt-12 pb-8 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-6 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              We'd Love to Hear From You
            </h2>
            <div className="w-12 h-0.5 bg-black mx-auto mb-8" />
            <p className="text-gray-500 leading-relaxed text-lg max-w-2xl mx-auto">
              Whether you're planning your next stay or have a special request,
              our dedicated team is here to provide an exceptional level of service.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="grid md:grid-cols-2 gap-16 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[#3B4A2C]/20" />
            <div>
              <h3 className="text-xl text-[#3B4A2C] tracking-wide mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Contact Details</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#3B4A2C]/60 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Address</p>
                    <p className="text-sm text-gray-500">322 Street Name<br />City, State 12345</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#3B4A2C]/60 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Phone</p>
                    <p className="text-sm text-gray-500">Reservations: 123-456-789<br />Direct: 123-456-7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#3B4A2C]/60 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Email</p>
                    <p className="text-sm text-gray-500">info@escapehotel.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#3B4A2C]/60 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1">Hours</p>
                    <p className="text-sm text-gray-500">Front Desk: 24 Hours<br />Check-in: 3:00 PM | Check-out: 11:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl text-[#3B4A2C] tracking-wide mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Getting Here</h3>
              {transportation.map((t) => (
                <div key={t.mode} className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">{t.mode}</p>
                    <ArrowRight className="w-4 h-4 text-[#3B4A2C]/60" />
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{t.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <div className="bg-white border border-gray-200 h-[400px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-[#3B4A2C]/30 mx-auto mb-4" />
              <p className="text-gray-900 font-medium">Interactive Map</p>
              <p className="text-gray-400 text-xs mt-1">322 Street Name, City, State 12345</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <h2 className="text-2xl text-gray-900 text-center mb-12 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Department Directory
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-10">
            {departments.map((d) => (
              <div key={d.name} className="text-center">
                <d.icon className="w-6 h-6 text-gray-400 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">{d.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-1">{d.description}</p>
                <p className="text-sm text-[#3B4A2C] font-medium">{d.phone}</p>
                <p className="text-xs text-gray-400">{d.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 px-8 bg-[#3B4A2C] text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl text-center mb-10 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Send Us a Message
          </h2>
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-transparent border border-white/30 text-white text-sm py-3 px-4 placeholder:text-white/40 outline-none focus:border-white/60 transition"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-transparent border border-white/30 text-white text-sm py-3 px-4 placeholder:text-white/40 outline-none focus:border-white/60 transition"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-transparent border border-white/30 text-white text-sm py-3 px-4 placeholder:text-white/40 outline-none focus:border-white/60 transition"
              />
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="bg-transparent border border-white/30 text-white text-sm py-3 px-4 outline-none focus:border-white/60 transition"
              >
                <option value="" className="text-gray-900">Select Subject</option>
                <option value="reservations" className="text-gray-900">Reservations</option>
                <option value="events" className="text-gray-900">Events & Weddings</option>
                <option value="groups" className="text-gray-900">Group Sales</option>
                <option value="feedback" className="text-gray-900">Guest Feedback</option>
                <option value="other" className="text-gray-900">Other</option>
              </select>
            </div>
            <textarea
              placeholder="Your Message"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-transparent border border-white/30 text-white text-sm py-3 px-4 placeholder:text-white/40 outline-none focus:border-white/60 transition resize-none"
            />
            <div className="text-center">
              <button className="inline-flex items-center gap-2 bg-[#C64A2C] text-white px-8 py-3 text-[12px] font-semibold tracking-wider hover:bg-[#B5432A] transition">
                <Send className="w-3.5 h-3.5" /> Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="bg-[#F5F2ED] py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="border-t border-[#3B4A2C]/20 mb-10" />
          <h2 className="text-2xl text-gray-900 text-center mb-10 tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Hours of Operation
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: "Front Desk", hours: "24 Hours" },
              { title: "Restaurant", hours: "6:30 AM – 10 PM" },
              { title: "Spa & Pool", hours: "6 AM – 10 PM" },
              { title: "Fitness", hours: "24 Hours" },
            ].map((item) => (
              <div key={item.title} className="bg-white px-4 py-4 text-center border border-gray-200">
                <Clock className="w-4 h-4 text-gray-400 mx-auto mb-2" />
                <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">{item.title}</p>
                <p className="text-xs text-gray-500 mt-1">{item.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#3B4A2C] pt-14 pb-0">
        <div className="max-w-5xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <div className="mb-6">
                <span className="block text-[9px] tracking-[0.2em] text-white/70 uppercase" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hotel</span>
                <span className="text-3xl text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Escape</span>
              </div>
              <p className="text-sm text-white/70 leading-relaxed mb-6">
                322 Street Name, City, State 12345<br />
                Reservations: 123-456-789<br />
                Email: example@email.com
              </p>
              <div className="flex gap-4 text-white/70 text-sm">
                <a href="#" className="hover:text-white transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="hover:text-white transition font-bold text-xs flex items-center">X</a>
                <a href="#" className="hover:text-white transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="#" className="hover:text-white transition font-bold text-xs flex items-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
                </a>
                <a href="#" className="hover:text-white transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 3.993L9 16z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl text-white mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Subscribe To Receive Our Latest News And Information
              </h3>
              <div className="flex gap-3 mb-4">
                <input type="text" placeholder="NAME" className="flex-1 bg-transparent border border-white/30 text-white text-sm py-2.5 px-3 placeholder:text-white/50 outline-none focus:border-white/60" />
                <input type="email" placeholder="EMAIL ADDRESS" className="flex-1 bg-transparent border border-white/30 text-white text-sm py-2.5 px-3 placeholder:text-white/50 outline-none focus:border-white/60" />
              </div>
              <div className="flex flex-col gap-2 text-[11px] text-white/70 mb-4">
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
                <button className="bg-[#C64A2C] text-white px-6 py-2 text-[12px] font-semibold tracking-wider hover:bg-[#B5432A] transition">
                  Submit
                </button>
                <a href="#" className="text-[11px] text-white/70 flex items-center gap-1 hover:text-white transition">
                  Get Notifications <Bell className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20">
          <div className="max-w-5xl mx-auto px-8 py-4 flex flex-wrap items-center justify-center gap-6 text-[11px] text-white/70 tracking-wider uppercase">
            {["Contact", "Press", "Blog", "FAQs", "Event Calendar", "Privacy Policy", "Accessibility", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-white transition">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}