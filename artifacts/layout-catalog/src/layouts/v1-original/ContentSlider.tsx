import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=500&fit=crop&q=80",
    title: "Luxurious Suites",
    subtitle: "Premium Comfort",
    description: "Our spacious suites feature premium bedding, elegant furnishings, and breathtaking views. Each room is designed to provide the ultimate retreat after a day of exploration.",
  },
  {
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=500&fit=crop",
    title: "Rooftop Lounge",
    subtitle: "Exclusive Experience",
    description: "Enjoy panoramic city views from our rooftop lounge. Perfect for sunset cocktails or a relaxing evening under the stars with curated drinks and light bites.",
  },
  {
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=500&fit=crop&q=80",
    title: "Wellness Center",
    subtitle: "Rejuvenate & Restore",
    description: "Our full-service wellness center offers massages, facials, and holistic treatments. Let our expert therapists guide you to complete relaxation and renewal.",
  },
];

export default function ContentSlider() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));

  const slide = slides[current];

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative rounded-lg overflow-hidden aspect-[4/3]">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-primary mb-2">{slide.subtitle}</p>
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-4">{slide.title}</h3>
            <p className="text-gray-600 leading-relaxed mb-6">{slide.description}</p>
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm text-gray-500">
                {current + 1} / {slides.length}
              </span>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
