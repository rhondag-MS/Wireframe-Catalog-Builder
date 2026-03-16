import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ArrowUpRight, Facebook, Twitter, Instagram, Users, CreditCard, Calendar, Headphones } from "lucide-react";

const contactCards = [
  { icon: MapPin, title: "Address", value: "310 W. 40th Street\nNew York, NY 10018", color: "bg-blue-50 text-blue-600" },
  { icon: Phone, title: "Phone", value: "Direct: 646-609-5122\nToll Free: 888-664-2549", color: "bg-emerald-50 text-emerald-600" },
  { icon: Mail, title: "Email", value: "info@madeuphotel.com\nreservations@madeuphotel.com", color: "bg-orange-50 text-orange-600" },
  { icon: Clock, title: "Hours", value: "Front Desk: 24 Hours\nCheck-in: 3 PM | Check-out: 11 AM", color: "bg-purple-50 text-purple-600" },
];

const departments = [
  { icon: Phone, name: "Front Desk", phone: "646-609-5122", email: "frontdesk@madeuphotel.com", hours: "24 hours", category: "Guest Services" },
  { icon: CreditCard, name: "Reservations", phone: "888-664-2549", email: "reservations@madeuphotel.com", hours: "7 AM – 10 PM", category: "Booking" },
  { icon: Calendar, name: "Events & Weddings", phone: "646-609-5123", email: "events@madeuphotel.com", hours: "9 AM – 6 PM", category: "Events" },
  { icon: Users, name: "Group Sales", phone: "646-609-5124", email: "groups@madeuphotel.com", hours: "9 AM – 5 PM", category: "Booking" },
  { icon: Headphones, name: "Concierge", phone: "646-609-5125", email: "concierge@madeuphotel.com", hours: "6 AM – 11 PM", category: "Guest Services" },
];

const nearbyPlaces = [
  { name: "Times Square", distance: "0.2 mi", time: "4 min walk" },
  { name: "Bryant Park", distance: "0.3 mi", time: "5 min walk" },
  { name: "Empire State Building", distance: "0.5 mi", time: "10 min walk" },
  { name: "Broadway Theater District", distance: "0.1 mi", time: "2 min walk" },
  { name: "Central Park South", distance: "0.8 mi", time: "15 min walk" },
  { name: "Penn Station", distance: "0.4 mi", time: "7 min walk" },
];

const navLinks = ["Our Hotel", "Your Stay", "Dining", "Weddings & Groups", "Gallery", "Explore", "Specials"];

export default function RosewoodSignature() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", department: "", message: "" });
  const [activeFilter, setActiveFilter] = useState("All");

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
              <Phone className="w-3.5 h-3.5" />
              Call: 888-666-1234
            </span>
            <button className="border border-[#1B2A4A] text-[#1B2A4A] px-5 py-2 text-[10px] font-bold tracking-wider uppercase hover:bg-[#1B2A4A] hover:text-white transition">
              Check Availability
            </button>
          </div>
        </div>
      </header>

      <section className="px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-[40vh] overflow-hidden">
            <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1400&h=500&fit=crop&q=80" alt="Hotel" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-2">Get in Touch</p>
              <h1 className="text-3xl font-bold text-white">Contact & Location</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            We're Here to Help
          </h2>
          <p className="text-gray-500 leading-relaxed text-[15px]">
            Whether you're planning your next visit or need assistance with your stay,
            our team is available around the clock to ensure your experience is exceptional.
            Reach out through any of the channels below.
          </p>
        </div>
      </section>

      <section className="px-6 py-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactCards.map((card) => (
            <div key={card.title} className="group bg-white border border-gray-100 overflow-hidden hover:shadow-lg transition-all p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-9 h-9 flex items-center justify-center ${card.color.split(" ")[0]}`}>
                  <card.icon className={`w-4 h-4 ${card.color.split(" ")[1]}`} />
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-sm text-gray-500 whitespace-pre-line">{card.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-50 border border-gray-100 h-[350px] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-[#1B2A4A]/30 mx-auto mb-3" />
              <p className="text-[#1B2A4A] font-semibold">Interactive Map</p>
              <p className="text-gray-400 text-xs mt-1">310 W. 40th Street, New York, NY 10018</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Department Directory</h2>
              <p className="text-sm text-gray-500 mt-1">Contact the right team for your needs</p>
            </div>
            <div className="flex gap-2">
              {["All", "Guest Services", "Booking", "Events"].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-full transition ${activeFilter === f ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.filter((d) => activeFilter === "All" || d.category === activeFilter).map((dept) => (
              <div key={dept.name} className="group bg-white border border-gray-100 p-6 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <dept.icon className="w-5 h-5 text-[#1B2A4A]/50" />
                    <h3 className="font-semibold text-gray-900">{dept.name}</h3>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-gray-900 transition" />
                </div>
                <div className="space-y-1 text-sm text-gray-500">
                  <p>{dept.phone}</p>
                  <p>{dept.email}</p>
                  <p className="text-xs text-gray-400">Hours: {dept.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Nearby Attractions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {nearbyPlaces.map((place) => (
              <div key={place.name} className="bg-white px-4 py-3 text-center border border-gray-100 hover:border-gray-300 transition cursor-default">
                <p className="text-sm text-gray-700 font-medium">{place.name}</p>
                <p className="text-xs text-gray-400 mt-1">{place.distance} · {place.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-8">
          <div className="overflow-hidden">
            <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=500&fit=crop&q=80" alt="Hotel lobby" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center">
            <div className="w-full">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="border border-gray-200 text-gray-900 text-sm py-3 px-4 placeholder:text-gray-300 outline-none focus:border-gray-400 transition"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border border-gray-200 text-gray-900 text-sm py-3 px-4 placeholder:text-gray-300 outline-none focus:border-gray-400 transition"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="border border-gray-200 text-gray-900 text-sm py-3 px-4 placeholder:text-gray-300 outline-none focus:border-gray-400 transition"
                  />
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="border border-gray-200 text-gray-900 text-sm py-3 px-4 outline-none focus:border-gray-400 transition"
                  >
                    <option value="">Select Department</option>
                    <option value="reservations">Reservations</option>
                    <option value="events">Events & Weddings</option>
                    <option value="groups">Group Sales</option>
                    <option value="concierge">Concierge</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-gray-200 text-gray-900 text-sm py-3 px-4 placeholder:text-gray-300 outline-none focus:border-gray-400 transition resize-none"
                />
                <button className="inline-flex items-center gap-2 bg-[#4A5168] text-white px-6 py-3 text-sm font-semibold tracking-wider uppercase hover:bg-[#3D4459] transition">
                  <Send className="w-3.5 h-3.5" /> Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative bg-[#343A50] text-white">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 0l12 12-12 12L0 12z' fill='none' stroke='%23ffffff' stroke-width='0.5'/%3E%3Cpath d='M12 4l8 8-8 8-8-8z' fill='none' stroke='%23ffffff' stroke-width='0.3'/%3E%3C/svg%3E")`,
            backgroundSize: "24px 24px",
          }}
        />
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
                <h3 className="text-xl font-semibold mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Ready To Make Your Escape?
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Name"
                    className="bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/60 transition"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="bg-transparent border-b border-white/30 pb-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/60 transition"
                  />
                </div>
                <div className="space-y-2 mb-6">
                  <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-white" />
                    I have read and agree to the <a href="#" className="underline hover:text-white">Privacy Policy</a>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-white/50 cursor-pointer">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-white" />
                    Yes, I would like to receive emails with exclusive specials and offers
                  </label>
                </div>
                <button className="border border-white text-white px-6 py-2.5 text-xs font-bold tracking-wider uppercase hover:bg-white hover:text-[#343A50] transition">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-6">
                <nav className="flex items-center gap-5 text-[10px] text-white/40 tracking-wider uppercase font-medium">
                  {["Contact", "Press Room", "Fact Sheet", "Partners"].map((link) => (
                    <a key={link} href="#" className="hover:text-white transition">{link}</a>
                  ))}
                </nav>
              </div>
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