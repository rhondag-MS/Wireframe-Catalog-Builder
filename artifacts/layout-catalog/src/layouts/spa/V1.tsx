import V1Layout from "../shared/V1Layout";
import { useState } from "react";
import { Droplets, Heart, Leaf, Sun, ChevronDown } from "lucide-react";

const services = [
  { icon: Droplets, title: "Hydrotherapy", description: "Therapeutic water treatments including mineral baths, steam rooms, and cold plunge pools.", price: "From $120" },
  { icon: Heart, title: "Massage Therapy", description: "Swedish, deep tissue, hot stone, and aromatherapy massages by certified therapists.", price: "From $150" },
  { icon: Leaf, title: "Body Treatments", description: "Exfoliating scrubs, detox wraps, and nourishing body masks using organic products.", price: "From $100" },
  { icon: Sun, title: "Facial Treatments", description: "Anti-aging, hydrating, and brightening facials customized for your skin type.", price: "From $130" },
];

const packages = [
  { name: "Half-Day Retreat", duration: "4 hours", price: "$350", includes: ["Aromatherapy massage", "Custom facial", "Light spa lunch", "Pool & sauna access"] },
  { name: "Full-Day Escape", duration: "8 hours", price: "$600", includes: ["Choice of massage", "Body treatment", "Custom facial", "Full spa lunch", "Pool & sauna access", "Relaxation room"] },
  { name: "Couples Package", duration: "3 hours", price: "$500", includes: ["Side-by-side massage", "Champagne toast", "Private soaking tub", "Pool & sauna access"] },
];

const faqs = [
  { question: "Do I need to book in advance?", answer: "We recommend booking at least 48 hours in advance, especially for weekends and holidays." },
  { question: "What should I wear?", answer: "Robes and slippers are provided. We recommend arriving 15 minutes early to enjoy the relaxation lounge." },
  { question: "What is your cancellation policy?", answer: "Cancellations must be made 24 hours before the appointment to avoid a 50% charge." },
];

export default function SpaV1() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <V1Layout>
      <section className="relative w-full h-[400px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1440&h=600&fit=crop&q=80" alt="Spa" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">The Maple Spa</h1>
            <p className="text-white/80 text-lg">Rejuvenate your body, mind, and spirit</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-widest text-primary mb-4">Wellness & Relaxation</p>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">A Sanctuary of Serenity</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Our full-service spa offers a curated menu of treatments designed to restore balance and rejuvenate from head to toe. Using only premium organic products, our expert therapists create personalized experiences.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Our Services</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s) => (
              <div key={s.title} className="bg-white rounded-lg p-6 border border-gray-100">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <s.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-gray-900">{s.title}</h3>
                  </div>
                  <span className="text-sm text-primary font-medium">{s.price}</span>
                </div>
                <p className="text-gray-600 text-sm">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Spa Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((p) => (
              <div key={p.name} className="border border-gray-200 rounded-lg p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{p.name}</h3>
                <p className="text-sm text-gray-500 mb-2">{p.duration}</p>
                <p className="text-2xl font-bold text-primary mb-4">{p.price}</p>
                <ul className="text-sm text-gray-600 space-y-2 text-left">
                  {p.includes.map((i) => (
                    <li key={i} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full" />{i}</li>
                  ))}
                </ul>
                <button className="mt-6 w-full bg-primary text-white py-2 text-sm font-medium rounded">Book Now</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-8">Spa FAQs</h2>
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
