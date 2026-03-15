import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What amenities are included with my room?",
    answer: "All rooms include complimentary high-speed WiFi, premium bedding, in-room coffee maker, smart TV with streaming services, and access to our fitness center and pool. Suites also include a mini bar and exclusive lounge access.",
  },
  {
    question: "Is the hotel pet-friendly?",
    answer: "Yes! We welcome well-behaved pets in designated pet-friendly rooms. A pet fee of $50 per night applies, and we provide pet beds, bowls, and treat bags upon arrival. Please notify us at the time of booking.",
  },
  {
    question: "What accessibility features does the hotel offer?",
    answer: "Our hotel is fully ADA-compliant with accessible guest rooms, roll-in showers, lowered fixtures, visual alarms, and TTY devices. Common areas include ramp access, elevators, and accessible parking. Service animals are always welcome.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request, subject to availability. Contact our front desk for arrangements.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-center text-gray-900 mb-4">FAQs</h2>
        <p className="text-gray-600 text-center mb-10">
          Find answers to commonly asked questions about our hotel and services.
        </p>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
