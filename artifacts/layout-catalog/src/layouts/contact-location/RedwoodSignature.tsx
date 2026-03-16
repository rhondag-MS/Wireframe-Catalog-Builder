import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ArrowRight, ChevronDown, Plus, Minus, Facebook, Instagram, Youtube, Users, CreditCard, Calendar, Headphones } from "lucide-react";

const departments = [
  { icon: Phone, name: "Front Desk", phone: "123-456-7890", hours: "24 hours", description: "Check-in, check-out, and general inquiries." },
  { icon: CreditCard, name: "Reservations", phone: "888-666-1234", hours: "7:00 AM – 10:00 PM", description: "New bookings and modifications." },
  { icon: Calendar, name: "Events", phone: "123-456-7891", hours: "9:00 AM – 6:00 PM", description: "Meetings, weddings, and special events." },
  { icon: Users, name: "Group Sales", phone: "123-456-7892", hours: "9:00 AM – 5:00 PM", description: "Corporate and group travel coordination." },
  { icon: Headphones, name: "Concierge", phone: "123-456-7893", hours: "6:00 AM – 11:00 PM", description: "Local recommendations and special requests." },
];

const faqs = [
  { question: "What is the best way to reach the hotel?", answer: "We are easily accessible by car, taxi, or public transit. From the airport, take a taxi or rideshare (approximately 20 minutes). The nearest train station is a 5-minute walk." },
  { question: "Is parking available?", answer: "Yes. Valet parking is available for $45/day. Self-parking is available at the adjacent garage for $35/day. Electric vehicle charging stations are provided." },
  { question: "What are the check-in and check-out times?", answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability." },
  { question: "Can I arrange airport transportation?", answer: "Yes, our concierge team can arrange private car service or shuttle transportation to and from all area airports. Please contact us at least 24 hours in advance." },
];

export default function RedwoodSignature() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
            <a href="#" className="hover:text-white/70 transition flex items-center gap-1">
              Explore <ChevronDown className="w-3 h-3" />
            </a>
            {["Gallery", "FAQs"].map((item) => (
              <a key={item} href="#" className="hover:text-white/70 transition">{item}</a>
            ))}
          </nav>
          <button className="bg-[#C2703E] hover:bg-[#A85E33] text-white px-5 py-2.5 text-[11px] font-bold tracking-wider uppercase transition flex-shrink-0">
            Book Your Stay
          </button>
        </div>
      </header>

      <section className="h-[60vh] relative">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&h=900&fit=crop&q=80" alt="Hotel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-1/3 left-8 md:left-16">
          <p className="text-white text-xs tracking-[0.3em] uppercase mb-4">Get in Touch</p>
          <h1 className="text-white text-3xl md:text-5xl uppercase tracking-wider leading-snug font-light">
            Contact<br />& Location
          </h1>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-6">Contact</p>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-8 leading-[1.15]">
                We're here whenever you need us.
              </h2>
              <div className="w-16 h-px bg-[#C2703E] mb-8" />
              <p className="text-gray-500 leading-relaxed text-lg mb-10">
                Whether you're planning your next getaway or need assistance with an existing reservation,
                our team is ready to help make your experience exceptional.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#C2703E] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-light text-lg">322 Street Name</p>
                    <p className="text-gray-500 text-sm">City, State 91505</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#C2703E] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-light text-lg">123.456.7890</p>
                    <p className="text-gray-500 text-sm">Toll Free: 888-666-1234</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#C2703E] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-light text-lg">info@madeuphotel.com</p>
                    <p className="text-gray-500 text-sm">We respond within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#C2703E] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-900 font-light text-lg">Front Desk: 24 Hours</p>
                    <p className="text-gray-500 text-sm">Check-in: 3 PM | Check-out: 11 AM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-[#F5F0E8] h-[450px] flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-[#3D4A3A]/30 mx-auto mb-4" />
                  <p className="text-[#3D4A3A] font-light text-lg">Interactive Map</p>
                  <p className="text-[#3D4A3A]/50 text-xs mt-1">322 Street Name, City, State 91505</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#3D4A3A] text-white px-8 py-5">
                <p className="text-3xl font-light" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>24/7</p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-white/70">Always Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8" style={{ backgroundColor: '#f5f0e8' }}>
        <div className="max-w-5xl mx-auto">
          <div className="w-12 h-px bg-[#3D4A3A]/30 mx-auto mb-10" />
          <h2 className="text-2xl md:text-3xl tracking-[0.15em] uppercase text-center text-[#3D4A3A] mb-16" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Department Directory</h2>
          <div className="space-y-4">
            {departments.map((dept) => (
              <div key={dept.name} className="flex items-center justify-between py-4 border-b border-[#3D4A3A]/10">
                <div className="flex items-center gap-4">
                  <dept.icon className="w-5 h-5 text-[#C2703E]" />
                  <div>
                    <span className="text-gray-900 font-light text-lg">{dept.name}</span>
                    <p className="text-gray-500 text-sm">{dept.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-900 text-sm">{dept.phone}</p>
                  <p className="text-gray-400 text-xs">{dept.hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-0">
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center px-8 lg:px-20 py-20">
            <div className="w-full max-w-lg">
              <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-4">Inquiries</p>
              <h3 className="text-3xl font-light text-gray-900 mb-6">Send Us a Message</h3>
              <div className="w-16 h-px bg-[#C2703E] mb-8" />
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-5">
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="border-b border-gray-200 text-gray-900 text-sm py-3 px-0 placeholder:text-gray-300 outline-none focus:border-[#C2703E] transition bg-transparent"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-b border-gray-200 text-gray-900 text-sm py-3 px-0 placeholder:text-gray-300 outline-none focus:border-[#C2703E] transition bg-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="border-b border-gray-200 text-gray-900 text-sm py-3 px-0 placeholder:text-gray-300 outline-none focus:border-[#C2703E] transition bg-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="border-b border-gray-200 text-gray-900 text-sm py-3 px-0 placeholder:text-gray-300 outline-none focus:border-[#C2703E] transition bg-transparent"
                  />
                </div>
                <textarea
                  placeholder="Message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border-b border-gray-200 text-gray-900 text-sm py-3 px-0 placeholder:text-gray-300 outline-none focus:border-[#C2703E] transition resize-none bg-transparent"
                />
                <button className="inline-flex items-center gap-2 bg-[#C2703E] hover:bg-[#A85E33] text-white px-6 py-3 text-xs font-bold tracking-wider uppercase transition">
                  <Send className="w-3.5 h-3.5" /> Send Message
                </button>
              </form>
            </div>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900&h=800&fit=crop&q=80" alt="Hotel lobby" className="w-full h-full object-cover min-h-[500px]" />
          </div>
        </div>
      </section>

      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-12">FAQ</p>
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gray-100">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between py-6 text-left">
                <span className="text-gray-900 font-light text-lg">{faq.question}</span>
                {openFaq === i ? <Minus className="w-4 h-4 text-gray-400" /> : <Plus className="w-4 h-4 text-gray-400" />}
              </button>
              {openFaq === i && <p className="pb-6 text-gray-500 text-sm leading-relaxed">{faq.answer}</p>}
            </div>
          ))}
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
            <a href="#" className="text-[#3D4A3A]/60 hover:text-[#3D4A3A] transition">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a4.954 4.954 0 00-.962 2.922c0 2.738 2.213 4.96 4.942 4.96 1.398 0 2.66-.587 3.559-1.523L12 18.202l2.498-2.86a4.942 4.942 0 003.56 1.523c2.728 0 4.942-2.222 4.942-4.96a4.955 4.955 0 00-.963-2.922L24 6.848h-4.36a13.573 13.573 0 00-7.634-2.553zM5.943 15.241a3.63 3.63 0 01-3.618-3.627 3.63 3.63 0 013.618-3.627 3.63 3.63 0 013.618 3.627 3.63 3.63 0 01-3.618 3.627zm12.114 0a3.63 3.63 0 01-3.618-3.627 3.63 3.63 0 013.618-3.627 3.63 3.63 0 013.618 3.627 3.63 3.63 0 01-3.618 3.627zM5.943 9.292a2.322 2.322 0 100 4.644 2.322 2.322 0 000-4.644zm12.114 0a2.322 2.322 0 100 4.644 2.322 2.322 0 000-4.644z" />
              </svg>
            </a>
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