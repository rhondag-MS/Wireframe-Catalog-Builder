import V1Layout from "../shared/V1Layout";
import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

const categories = ["All", "Amenities", "Attractions", "Dining", "General", "Meetings", "Rooms"];

const faqs = [
  { category: "General", question: "What are the check-in and check-out times?", answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability." },
  { category: "General", question: "Is parking available at the hotel?", answer: "Yes, we offer both self-parking ($25/day) and valet parking ($40/day). Electric vehicle charging stations are available in the parking garage." },
  { category: "Amenities", question: "Does the hotel have a pool?", answer: "Yes, we have a heated outdoor pool open year-round from 6 AM to 10 PM. Pool towels are provided at the pool deck." },
  { category: "Amenities", question: "Is the fitness center open 24 hours?", answer: "Yes, our fitness center is open 24/7 for all registered guests. Key card access is required after 10 PM." },
  { category: "Dining", question: "What restaurants are in the hotel?", answer: "We have two on-site restaurants: Cedar Restaurant (fine dining, dinner only) and The Garden Café (casual, breakfast through lunch). Room service is available 24/7." },
  { category: "Dining", question: "Can you accommodate dietary restrictions?", answer: "Absolutely. Our chefs can accommodate vegetarian, vegan, gluten-free, and allergy-specific needs. Please inform us at the time of reservation." },
  { category: "Rooms", question: "Do all rooms have a view?", answer: "Most rooms offer city or garden views. For guaranteed views of specific landmarks, we recommend booking a premium or suite category." },
  { category: "Rooms", question: "Are connecting rooms available?", answer: "Yes, connecting rooms are available upon request. We recommend booking early to ensure availability, especially during peak seasons." },
  { category: "Meetings", question: "What meeting spaces are available?", answer: "We have 8 meeting rooms ranging from intimate boardrooms (10 guests) to our Grand Ballroom (500 guests). All spaces include complimentary WiFi and AV equipment." },
  { category: "Attractions", question: "What attractions are nearby?", answer: "We're within walking distance of downtown San Jose, SAP Center, The Tech Interactive, and San Jose Museum of Art. Our concierge can arrange tours and tickets." },
];

export default function FaqsV1() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState("");

  const filtered = faqs.filter((f) => {
    const matchesCat = activeCategory === "All" || f.category === activeCategory;
    const matchesSearch = !search || f.question.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <V1Layout>
      <section className="relative w-full h-[300px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1440&h=400&fit=crop&q=80" alt="Hotel lobby" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Frequently Asked Questions</h1>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[220px_1fr] gap-10">
            <div>
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border border-gray-300 rounded pl-10 pr-4 py-2 text-sm"
                />
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Categories</h3>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                      className={`w-full text-left px-3 py-2 text-sm rounded transition ${activeCategory === cat ? "bg-primary text-white" : "text-gray-600 hover:bg-gray-100"}`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              {filtered.length === 0 && <p className="text-gray-500 text-sm">No questions found.</p>}
              {filtered.map((faq, i) => (
                <div key={i} className="border border-gray-200 rounded-lg">
                  <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                    <div>
                      <span className="text-xs text-primary font-medium mr-2">{faq.category}</span>
                      <span className="font-medium text-gray-900">{faq.question}</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${openIndex === i ? "rotate-180" : ""}`} />
                  </button>
                  {openIndex === i && (
                    <div className="px-6 pb-4"><p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </V1Layout>
  );
}
