import V1Layout from "../shared/V1Layout";
import { useState } from "react";
import { PawPrint, ChevronDown, Check } from "lucide-react";

const policies = [
  { title: "Pet Fee", description: "$50 per pet, per night. Maximum 2 pets per room." },
  { title: "Weight Limit", description: "Pets up to 50 lbs are welcome. Larger pets may be accommodated with prior approval." },
  { title: "Designated Areas", description: "Pet-friendly rooms are located on floors 2-4. Outdoor pet relief areas are available." },
  { title: "Pet Amenities", description: "We provide pet beds, bowls, and treat bags upon arrival. Dog walking service available." },
];

const rules = [
  "Pets must be on a leash in all common areas",
  "Do not leave pets unattended in rooms",
  "Guests are responsible for pet damage",
  "Service animals are always welcome at no charge",
  "Pet-sitting and dog walking services available",
  "Nearby pet-friendly parks and trails",
];

const faqs = [
  { question: "What types of pets are allowed?", answer: "We welcome dogs and cats. Other pets may be accommodated with prior approval — please contact our front desk." },
  { question: "Are there pet-friendly dining options?", answer: "Yes, The Garden Café has a pet-friendly patio where your furry companion can join you for breakfast or lunch." },
  { question: "Is there a pet deposit?", answer: "No deposit is required, but guests are responsible for any damages caused by their pet during their stay." },
];

export default function PetFriendlyV1() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <V1Layout>
      <section className="relative w-full h-[350px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1440&h=500&fit=crop&q=80" alt="Pet friendly hotel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white flex items-center gap-3">
            <PawPrint className="w-10 h-10" /> Pet Friendly
          </h1>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Your Pets Are Welcome</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            At Maple Hotel, we believe the best trips include every member of the family — including the four-legged ones.
            We offer pet-friendly accommodations with special amenities to make your pet's stay as comfortable as yours.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Pet Policy & Fees</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {policies.map((p) => (
              <div key={p.title} className="bg-white rounded-lg p-6 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop&q=80" alt="Dog at hotel" className="w-full h-[350px] object-cover rounded-lg" />
          <div>
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Pet Guidelines</h2>
            <div className="space-y-3">
              {rules.map((rule) => (
                <div key={rule} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-8">Pet FAQs</h2>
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
