import V2Layout from "../shared/V2Layout";
import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

const categories = ["All", "Amenities", "Attractions", "Dining", "General", "Meetings", "Rooms"];

const faqs = [
  { category: "General", question: "What are the check-in and check-out times?", answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability." },
  { category: "General", question: "Is parking available at the hotel?", answer: "Yes, we offer both self-parking ($25/day) and valet parking ($40/day). Electric vehicle charging stations are available in the parking garage." },
  { category: "Amenities", question: "Does the hotel have a pool?", answer: "Yes, we have a heated outdoor pool open year-round from 6 AM to 10 PM. Pool towels are provided." },
  { category: "Amenities", question: "Is the fitness center open 24 hours?", answer: "Yes, our fitness center is open 24/7. Key card access is required after 10 PM." },
  { category: "Dining", question: "What restaurants are in the hotel?", answer: "Cedar Restaurant (fine dining) and The Garden Café (casual). Room service is available 24/7." },
  { category: "Dining", question: "Can you accommodate dietary restrictions?", answer: "Our chefs accommodate vegetarian, vegan, gluten-free, and allergy-specific needs." },
  { category: "Rooms", question: "Do all rooms have a view?", answer: "Most rooms offer city or garden views. Premium and suite categories guarantee specific views." },
  { category: "Rooms", question: "Are connecting rooms available?", answer: "Yes, connecting rooms are available upon request. Book early for peak seasons." },
  { category: "Meetings", question: "What meeting spaces are available?", answer: "8 meeting rooms from intimate boardrooms (10 guests) to our Grand Ballroom (500 guests)." },
  { category: "Attractions", question: "What attractions are nearby?", answer: "Walking distance to downtown San Jose, SAP Center, The Tech Interactive, and San Jose Museum of Art." },
];

export default function FaqsV2() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = faqs.filter((f) => activeCategory === "All" || f.category === activeCategory);

  return (
    <V2Layout>
      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Have Questions?</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Frequently Asked
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Find answers to common questions about your stay, our amenities, and services.
          </p>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                className={`px-5 py-2 text-xs uppercase tracking-widest transition ${activeCategory === cat ? "bg-gray-900 text-white" : "border border-gray-200 text-gray-600 hover:border-gray-400"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filtered.map((faq, i) => (
              <div key={i} className={`bg-white transition-all ${openIndex === i ? "shadow-md" : ""}`}>
                <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left">
                  <span className="font-medium text-gray-900">{faq.question}</span>
                  {openIndex === i ? <Minus className="w-5 h-5 text-amber-700 flex-shrink-0" /> : <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />}
                </button>
                {openIndex === i && (
                  <div className="px-6 pb-5"><p className="text-gray-500 text-sm leading-relaxed">{faq.answer}</p></div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center p-10 bg-gray-50">
            <MessageCircle className="w-8 h-8 text-amber-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Still have questions?</h3>
            <p className="text-gray-500 text-sm mb-6">Our team is here to help with anything you need.</p>
            <button className="bg-gray-900 text-white px-8 py-3 text-xs uppercase tracking-widest font-medium hover:bg-gray-800 transition">Contact Us</button>
          </div>
        </div>
      </section>
    </V2Layout>
  );
}
