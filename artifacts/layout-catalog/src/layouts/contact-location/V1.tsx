import V1Layout from "../shared/V1Layout";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ChevronDown } from "lucide-react";

const departments = [
  { name: "Front Desk", phone: "408-200-2211", email: "frontdesk@maplehotel.com", hours: "24/7" },
  { name: "Reservations", phone: "408-200-2212", email: "reservations@maplehotel.com", hours: "8AM - 10PM" },
  { name: "Events & Catering", phone: "408-200-2213", email: "events@maplehotel.com", hours: "9AM - 6PM" },
  { name: "Concierge", phone: "408-200-2214", email: "concierge@maplehotel.com", hours: "7AM - 11PM" },
];

const directions = [
  { from: "San Jose Airport (SJC)", distance: "3.2 miles", time: "~10 min drive" },
  { from: "San Francisco Airport (SFO)", distance: "32 miles", time: "~40 min drive" },
  { from: "Downtown San Jose", distance: "0.5 miles", time: "~5 min walk" },
];

export default function ContactLocationV1() {
  const [openDept, setOpenDept] = useState<number | null>(0);

  return (
    <V1Layout>
      <section className="relative w-full h-[350px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1440&h=500&fit=crop&q=80" alt="Hotel entrance" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Contact & Location</h1>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Find Us</h2>
            <div className="bg-gray-100 rounded-lg h-[300px] flex items-center justify-center mb-6">
              <div className="text-center text-gray-500">
                <MapPin className="w-12 h-12 mx-auto mb-2 text-primary" />
                <p className="font-medium">123 Main Street</p>
                <p>San Jose, CA 95113</p>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Getting Here</h3>
            <div className="space-y-3">
              {directions.map((d) => (
                <div key={d.from} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-700">{d.from}</span>
                  <span className="text-sm text-gray-500">{d.distance} &middot; {d.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Get in Touch</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" className="border border-gray-300 rounded px-4 py-2.5 text-sm w-full" />
                <input type="text" placeholder="Last Name" className="border border-gray-300 rounded px-4 py-2.5 text-sm w-full" />
              </div>
              <input type="email" placeholder="Email Address" className="border border-gray-300 rounded px-4 py-2.5 text-sm w-full" />
              <input type="tel" placeholder="Phone Number" className="border border-gray-300 rounded px-4 py-2.5 text-sm w-full" />
              <select className="border border-gray-300 rounded px-4 py-2.5 text-sm w-full text-gray-500">
                <option>Select Department</option>
                <option>Front Desk</option>
                <option>Reservations</option>
                <option>Events</option>
              </select>
              <textarea placeholder="Your Message" rows={4} className="border border-gray-300 rounded px-4 py-2.5 text-sm w-full" />
              <button type="button" className="bg-primary text-white px-8 py-2.5 text-sm font-medium rounded">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Department Contacts</h2>
          <div className="space-y-3">
            {departments.map((dept, i) => (
              <div key={dept.name} className="border border-gray-200 rounded-lg bg-white">
                <button onClick={() => setOpenDept(openDept === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="font-medium text-gray-900">{dept.name}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openDept === i ? "rotate-180" : ""}`} />
                </button>
                {openDept === i && (
                  <div className="px-6 pb-4 grid sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600"><Phone className="w-4 h-4 text-primary" />{dept.phone}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-600"><Mail className="w-4 h-4 text-primary" />{dept.email}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-600"><Clock className="w-4 h-4 text-primary" />{dept.hours}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </V1Layout>
  );
}
