import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, Users, CreditCard, Calendar, Headphones, ChevronDown } from "lucide-react";

const departments = [
  { icon: Phone, name: "Front Desk", phone: "123-456-7890", email: "frontdesk@escapehotel.com", hours: "24 hours" },
  { icon: CreditCard, name: "Reservations", phone: "888-666-1234", email: "reservations@escapehotel.com", hours: "7:00 AM – 10:00 PM" },
  { icon: Calendar, name: "Events & Catering", phone: "123-456-7891", email: "events@escapehotel.com", hours: "9:00 AM – 6:00 PM" },
  { icon: Users, name: "Group Sales", phone: "123-456-7892", email: "groups@escapehotel.com", hours: "9:00 AM – 5:00 PM" },
  { icon: Headphones, name: "Guest Services", phone: "123-456-7893", email: "concierge@escapehotel.com", hours: "6:00 AM – 11:00 PM" },
];

const nearbyAttractions = [
  { name: "Convention Center", distance: "0.3 miles", time: "5 min walk" },
  { name: "City Museum of Art", distance: "0.5 miles", time: "8 min walk" },
  { name: "Central Park", distance: "0.7 miles", time: "12 min walk" },
  { name: "Shopping District", distance: "0.4 miles", time: "6 min walk" },
  { name: "Theater Row", distance: "0.6 miles", time: "10 min walk" },
];

export default function MapleSignature() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", department: "", message: "" });
  const [openDept, setOpenDept] = useState<number | null>(0);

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

      <section className="relative w-full h-[400px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1440&h=500&fit=crop" alt="Hotel exterior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-16 left-0 right-0 text-center">
          <p className="text-white/70 text-xs uppercase tracking-[0.25em] mb-3">Get in Touch</p>
          <p className="text-white text-3xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Contact & Location</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#8B7355] mb-4">Welcome</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1a1a2e] mb-6">We're Here to Help</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-6" />
          <p className="text-gray-600 leading-relaxed text-lg">
            Whether you're planning a visit, booking an event, or simply have a question,
            our dedicated team is ready to assist you. Reach out to us through any of the channels below.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#f8f6f3]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center text-[#1a1a2e] mb-3">Contact Information</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-12" />
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center bg-white p-8 border border-gray-100">
              <div className="w-14 h-14 mx-auto mb-4 border-2 border-[#8B7355] rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#8B7355]" />
              </div>
              <h3 className="text-base font-semibold text-[#1a1a2e] mb-2 uppercase tracking-wide">Address</h3>
              <p className="text-gray-600 text-sm">322 Street Name<br />City, State 91505</p>
            </div>
            <div className="text-center bg-white p-8 border border-gray-100">
              <div className="w-14 h-14 mx-auto mb-4 border-2 border-[#8B7355] rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-[#8B7355]" />
              </div>
              <h3 className="text-base font-semibold text-[#1a1a2e] mb-2 uppercase tracking-wide">Phone</h3>
              <p className="text-gray-600 text-sm">Reservations: 888-666-1234<br />Direct: 123-456-7890</p>
            </div>
            <div className="text-center bg-white p-8 border border-gray-100">
              <div className="w-14 h-14 mx-auto mb-4 border-2 border-[#8B7355] rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-[#8B7355]" />
              </div>
              <h3 className="text-base font-semibold text-[#1a1a2e] mb-2 uppercase tracking-wide">Email</h3>
              <p className="text-gray-600 text-sm">info@escapehotel.com<br />reservations@escapehotel.com</p>
            </div>
          </div>
          <div className="bg-white border border-gray-100 h-[350px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-[#8B7355] mx-auto mb-3" />
              <p className="text-[#1a1a2e] font-semibold uppercase tracking-wide text-sm">Interactive Map</p>
              <p className="text-gray-400 text-xs mt-1">322 Street Name, City, State 91505</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#8B7355] mb-2">Departments</p>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#1a1a2e] mb-4">Department Directory</h3>
              <div className="w-12 h-px bg-[#8B7355] mb-8" />
              <div className="space-y-3">
                {departments.map((dept, i) => (
                  <div key={dept.name} className="border border-gray-200">
                    <button onClick={() => setOpenDept(openDept === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                      <div className="flex items-center gap-3">
                        <dept.icon className="w-4 h-4 text-[#8B7355]" />
                        <span className="font-medium text-[#1a1a2e]">{dept.name}</span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openDept === i ? "rotate-180" : ""}`} />
                    </button>
                    {openDept === i && (
                      <div className="px-6 pb-4 text-sm text-gray-600 space-y-1">
                        <p>Phone: {dept.phone}</p>
                        <p>Email: {dept.email}</p>
                        <p>Hours: {dept.hours}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#8B7355] mb-2">Nearby</p>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#1a1a2e] mb-4">Area Attractions</h3>
              <div className="w-12 h-px bg-[#8B7355] mb-8" />
              <div className="space-y-4">
                {nearbyAttractions.map((a) => (
                  <div key={a.name} className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#8B7355]" />
                      <span className="text-[#1a1a2e]">{a.name}</span>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      <span>{a.distance}</span>
                      <span className="text-gray-300 mx-2">·</span>
                      <span>{a.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 bg-[#f8f6f3] p-6 border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-[#8B7355]" />
                  <h4 className="font-semibold text-[#1a1a2e] uppercase tracking-wide text-sm">Hotel Hours</h4>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Front Desk: 24 hours</p>
                  <p>Check-in: 3:00 PM</p>
                  <p>Check-out: 11:00 AM</p>
                  <p>Restaurant: 6:30 AM – 10:00 PM</p>
                  <p>Pool: 6:00 AM – 10:00 PM</p>
                  <p>Fitness Center: 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#2C4A6E] text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-3">Send Us a Message</h2>
          <div className="w-16 h-px bg-[#8B7355] mx-auto mb-8" />
          <p className="text-center text-white/70 mb-10">Have a question or special request? We'd love to hear from you.</p>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-white/10 border border-white/20 text-white text-sm py-3 px-4 placeholder:text-white/40 outline-none focus:border-white/50 transition"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-white/10 border border-white/20 text-white text-sm py-3 px-4 placeholder:text-white/40 outline-none focus:border-white/50 transition"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-white/10 border border-white/20 text-white text-sm py-3 px-4 placeholder:text-white/40 outline-none focus:border-white/50 transition"
              />
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="bg-white/10 border border-white/20 text-white text-sm py-3 px-4 outline-none focus:border-white/50 transition"
              >
                <option value="" className="text-gray-900">Select Department</option>
                <option value="reservations" className="text-gray-900">Reservations</option>
                <option value="events" className="text-gray-900">Events & Catering</option>
                <option value="groups" className="text-gray-900">Group Sales</option>
                <option value="concierge" className="text-gray-900">Concierge</option>
                <option value="other" className="text-gray-900">General Inquiry</option>
              </select>
            </div>
            <textarea
              placeholder="Your Message"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-white/10 border border-white/20 text-white text-sm py-3 px-4 placeholder:text-white/40 outline-none focus:border-white/50 transition resize-none"
            />
            <div className="text-center">
              <button className="inline-flex items-center gap-2 border border-white text-white px-8 py-3 text-[12px] tracking-[0.15em] uppercase hover:bg-white hover:text-[#2C4A6E] transition">
                <Send className="w-3.5 h-3.5" /> Submit Inquiry
              </button>
            </div>
          </form>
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
                  <button className="bg-white/20 border border-white/30 text-white px-4 py-2.5 text-[12px] tracking-wider hover:bg-white/30 transition">
                    Subscribe
                  </button>
                </div>
                <p className="text-[10px] text-white/50 leading-relaxed">
                  By subscribing you agree to with our <a href="#" className="underline">Privacy Policy</a> and provide consent to receive updates from our company.
                </p>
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
                  {[
                    { name: "Facebook", icon: "f" },
                    { name: "Instagram", icon: "ig" },
                    { name: "Twitter", icon: "X" },
                    { name: "Youtube", icon: "yt" },
                  ].map((s) => (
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