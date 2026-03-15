import V1Layout from "../shared/V1Layout";
import { useState } from "react";
import { Briefcase, Wifi, Monitor, Coffee, Car, ChevronDown, Check } from "lucide-react";

const features = [
  { icon: Wifi, title: "High-Speed WiFi", description: "Complimentary fiber-optic internet in all rooms and meeting spaces." },
  { icon: Monitor, title: "Business Center", description: "24/7 business center with printing, scanning, and video conferencing." },
  { icon: Coffee, title: "Executive Lounge", description: "Complimentary breakfast, evening appetizers, and premium beverages." },
  { icon: Car, title: "Airport Shuttle", description: "Complimentary shuttle service to and from San Jose International Airport." },
];

const faqs = [
  { question: "Do you offer corporate rates?", answer: "Yes, we offer competitive corporate rates for frequent business travelers and company accounts. Contact our sales team for details." },
  { question: "Can I earn loyalty points?", answer: "Yes, business travelers earn points on every stay that can be redeemed for free nights, upgrades, and exclusive experiences." },
  { question: "Is there a co-working space?", answer: "Our lobby lounge doubles as a co-working space with comfortable seating, power outlets, and complimentary coffee." },
];

export default function BusinessTravelV1() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <V1Layout>
      <section className="relative w-full h-[350px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1440&h=500&fit=crop&q=80" alt="Business center" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white flex items-center gap-3">
            <Briefcase className="w-10 h-10" /> Business Travel
          </h1>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Work Meets Comfort</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Whether you're in town for a conference, client meeting, or extended project, Maple Hotel provides everything you need for a productive and comfortable business trip.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Business Amenities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-lg p-6 border border-gray-100 flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                  <p className="text-gray-600 text-sm">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop&q=80" alt="Business suite" className="w-full h-[350px] object-cover rounded-lg" />
          <div>
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Executive Rooms</h2>
            <p className="text-gray-600 mb-4">Our executive rooms are designed with the business traveler in mind, featuring ergonomic workspaces and premium connectivity.</p>
            {["Ergonomic desk and chair", "Dual monitor setup available", "Nespresso coffee machine", "Express laundry service", "Late checkout (subject to availability)"].map((f) => (
              <div key={f} className="flex items-center gap-2 py-1.5 text-sm text-gray-600">
                <Check className="w-4 h-4 text-primary" /> {f}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-8">Business Travel FAQs</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-lg bg-white">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="font-medium text-gray-900">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && <div className="px-6 pb-4"><p className="text-gray-600 text-sm">{faq.answer}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </V1Layout>
  );
}
