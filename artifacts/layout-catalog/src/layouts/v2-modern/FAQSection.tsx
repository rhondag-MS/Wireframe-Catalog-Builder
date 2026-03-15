import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What amenities are included with my room?",
    answer: "All rooms include complimentary high-speed WiFi, premium bedding, in-room coffee maker, smart TV with streaming services, and access to our fitness center and pool. Suites also include a mini bar and exclusive lounge access.",
  },
  {
    question: "Is the hotel pet-friendly?",
    answer: "Yes! We welcome well-behaved pets in designated pet-friendly rooms. A pet fee of $50 per night applies, and we provide pet beds, bowls, and treat bags upon arrival.",
  },
  {
    question: "What accessibility features does the hotel offer?",
    answer: "Our hotel is fully ADA-compliant with accessible guest rooms, roll-in showers, lowered fixtures, visual alarms, and TTY devices. Service animals are always welcome.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-8 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Questions?</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Frequently Asked
          </h2>
        </div>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`bg-white transition-all duration-300 ${openIndex === i ? "shadow-md" : ""}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-medium text-gray-900 text-[15px]">{faq.question}</span>
                {openIndex === i ? (
                  <Minus className="w-5 h-5 text-amber-700 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5">
                  <p className="text-gray-500 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
