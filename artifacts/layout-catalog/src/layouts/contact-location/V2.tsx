import V2Layout from "../shared/V2Layout";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";

const departments = [
  { name: "Front Desk", phone: "408-200-2211", email: "frontdesk@maplehotel.com", hours: "24/7" },
  { name: "Reservations", phone: "408-200-2212", email: "reservations@maplehotel.com", hours: "8AM - 10PM" },
  { name: "Events & Catering", phone: "408-200-2213", email: "events@maplehotel.com", hours: "9AM - 6PM" },
  { name: "Concierge", phone: "408-200-2214", email: "concierge@maplehotel.com", hours: "7AM - 11PM" },
];

export default function ContactLocationV2() {
  return (
    <V2Layout>
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Get in Touch</p>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Contact &<br />Location
            </h1>
            <p className="text-gray-500 mb-10 leading-relaxed">
              We'd love to hear from you. Reach out to our team for reservations, event planning, or any questions about your stay.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {departments.map((dept) => (
                <div key={dept.name} className="p-5 border border-gray-100 hover:border-amber-700/20 hover:shadow-md transition-all">
                  <h3 className="font-semibold text-gray-900 mb-3">{dept.name}</h3>
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-amber-700" />{dept.phone}</div>
                    <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-amber-700" />{dept.email}</div>
                    <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-amber-700" />{dept.hours}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 p-5 bg-gray-50">
              <MapPin className="w-5 h-5 text-amber-700 mt-0.5" />
              <div>
                <p className="font-medium text-gray-900">123 Main Street, San Jose, CA 95113</p>
                <p className="text-sm text-gray-500 mt-1">3.2 mi from SJC Airport &middot; Downtown San Jose</p>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gray-100 h-[250px] flex items-center justify-center mb-8">
              <div className="text-center text-gray-400">
                <MapPin className="w-10 h-10 mx-auto mb-2" />
                <p className="text-sm">Interactive Map</p>
              </div>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="border border-gray-200 px-4 py-3 text-sm w-full focus:outline-none focus:border-amber-700" />
                <input type="text" placeholder="Last Name" className="border border-gray-200 px-4 py-3 text-sm w-full focus:outline-none focus:border-amber-700" />
              </div>
              <input type="email" placeholder="Email Address" className="border border-gray-200 px-4 py-3 text-sm w-full focus:outline-none focus:border-amber-700" />
              <input type="tel" placeholder="Phone Number" className="border border-gray-200 px-4 py-3 text-sm w-full focus:outline-none focus:border-amber-700" />
              <textarea placeholder="Your Message" rows={4} className="border border-gray-200 px-4 py-3 text-sm w-full focus:outline-none focus:border-amber-700" />
              <button type="button" className="bg-gray-900 text-white px-8 py-3 text-xs uppercase tracking-widest font-medium hover:bg-gray-800 transition flex items-center gap-2">
                Send Message <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </V2Layout>
  );
}
