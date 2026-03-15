import V2Layout from "../shared/V2Layout";
import { useState } from "react";
import { PawPrint, Plus, Minus, Check } from "lucide-react";

const policies = [
  { title: "Pet Fee", detail: "$50/pet/night", description: "Maximum 2 pets per room" },
  { title: "Weight Limit", detail: "Up to 50 lbs", description: "Larger pets with prior approval" },
  { title: "Pet Amenities", detail: "Complimentary", description: "Beds, bowls, treats provided" },
  { title: "Dog Walking", detail: "On Request", description: "Professional service available" },
];

const faqs = [
  { question: "What types of pets are allowed?", answer: "Dogs and cats welcome. Other pets may be accommodated with prior approval." },
  { question: "Are there pet-friendly dining options?", answer: "The Garden Café has a pet-friendly patio for breakfast and lunch." },
  { question: "Is there a pet deposit?", answer: "No deposit required. Guests are responsible for any damages." },
];

export default function PetFriendlyV2() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <V2Layout>
      <section className="grid lg:grid-cols-2 min-h-[70vh]">
        <div className="flex items-center px-8 lg:px-16 py-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-700/10 rounded-full flex items-center justify-center">
                <PawPrint className="w-6 h-6 text-amber-700" />
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-700">We Love Pets</p>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Pet Friendly<br />Accommodations
            </h1>
            <p className="text-gray-500 leading-relaxed mb-8">
              The best trips include every member of the family — including the four-legged ones.
              Special amenities ensure your pet's stay is as comfortable as yours.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {policies.map((p) => (
                <div key={p.title} className="p-4 border border-gray-100">
                  <p className="text-xs text-amber-700 uppercase tracking-wider">{p.title}</p>
                  <p className="text-lg font-bold text-gray-900">{p.detail}</p>
                  <p className="text-xs text-gray-500">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="relative min-h-[400px]">
          <img src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=800&fit=crop&q=80" alt="Pet friendly" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-24 px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop&q=80" alt="Dog" className="w-full h-[350px] object-cover" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Guidelines</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Pet Rules</h2>
            {["Leash required in common areas", "Don't leave pets unattended", "Guests responsible for damages", "Service animals always welcome", "Pet-sitting services available", "Nearby pet-friendly parks"].map((r) => (
              <div key={r} className="flex items-center gap-3 py-2">
                <Check className="w-4 h-4 text-amber-700" />
                <span className="text-sm text-gray-600">{r}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Questions?</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Pet FAQs</h2>
          </div>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className={`bg-white transition-all ${openFaq === i ? "shadow-md" : ""}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left">
                  <span className="font-medium text-gray-900">{faq.question}</span>
                  {openFaq === i ? <Minus className="w-5 h-5 text-amber-700" /> : <Plus className="w-5 h-5 text-gray-400" />}
                </button>
                {openFaq === i && <div className="px-6 pb-5"><p className="text-gray-500 text-sm">{faq.answer}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </V2Layout>
  );
}
