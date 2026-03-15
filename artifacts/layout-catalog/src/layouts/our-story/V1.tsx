import V1Layout from "../shared/V1Layout";
import { useState } from "react";

const timeline = [
  { year: "1985", title: "The Beginning", description: "Maple Hotel was founded with a vision to create a world-class hospitality experience in the heart of San Jose.", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop&q=80" },
  { year: "1995", title: "First Renovation", description: "A complete renovation added 50 luxury suites, a rooftop lounge, and the award-winning Cedar Restaurant.", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop&q=80" },
  { year: "2005", title: "Spa & Wellness", description: "The Maple Spa & Wellness Center opened, offering world-class treatments and a state-of-the-art fitness facility.", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop&q=80" },
  { year: "2015", title: "Going Green", description: "We achieved LEED Gold certification, committing to sustainable practices in every aspect of our operations.", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&h=400&fit=crop&q=80" },
  { year: "2024", title: "A New Chapter", description: "Celebrating nearly four decades of hospitality excellence with a modern refresh and expanded event facilities.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80" },
];

export default function OurStoryV1() {
  const [activeYear, setActiveYear] = useState(0);
  const item = timeline[activeYear];

  return (
    <V1Layout>
      <section className="relative w-full h-[350px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1440&h=500&fit=crop&q=80" alt="Hotel history" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Our Story</h1>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-primary mb-4">Since 1985</p>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">A Legacy of Hospitality</h2>
          <p className="text-gray-600 leading-relaxed">
            For nearly four decades, Maple Hotel has been a beacon of luxury and comfort. What began as a small boutique property has grown into one of the region's most celebrated hospitality destinations.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-center gap-2 mb-12 flex-wrap">
            {timeline.map((t, i) => (
              <button
                key={t.year}
                onClick={() => setActiveYear(i)}
                className={`px-5 py-2 text-sm font-medium rounded-full transition ${activeYear === i ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"}`}
              >
                {t.year}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <img src={item.image} alt={item.title} className="w-full h-[300px] object-cover rounded-lg" />
            <div>
              <span className="text-primary font-bold text-lg">{item.year}</span>
              <h3 className="text-2xl font-serif font-bold text-gray-900 mt-2 mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Our Journey</h2>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />
            {timeline.map((t, i) => (
              <div key={t.year} className={`relative grid md:grid-cols-2 gap-8 mb-12 ${i % 2 === 0 ? "" : "md:direction-rtl"}`}>
                <div className={`${i % 2 === 0 ? "md:text-right md:pr-12" : "md:order-2 md:pl-12"}`}>
                  <span className="text-primary font-bold">{t.year}</span>
                  <h3 className="text-xl font-semibold text-gray-900 mt-1 mb-2">{t.title}</h3>
                  <p className="text-gray-600 text-sm">{t.description}</p>
                </div>
                <div className={`${i % 2 === 0 ? "md:pl-12" : "md:order-1 md:text-right md:pr-12"}`}>
                  <img src={t.image} alt={t.title} className="w-full h-[180px] object-cover rounded-lg" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 top-2 w-4 h-4 bg-primary rounded-full border-4 border-white hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </V1Layout>
  );
}
