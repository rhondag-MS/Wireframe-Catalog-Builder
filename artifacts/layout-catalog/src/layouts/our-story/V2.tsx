import V2Layout from "../shared/V2Layout";

const timeline = [
  { year: "1985", title: "The Beginning", description: "Founded with a vision to create a world-class hospitality experience in San Jose.", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop&q=80" },
  { year: "1995", title: "First Renovation", description: "Added 50 luxury suites, a rooftop lounge, and the award-winning Cedar Restaurant.", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop&q=80" },
  { year: "2005", title: "Spa & Wellness", description: "Opened the Maple Spa & Wellness Center with world-class treatments.", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop&q=80" },
  { year: "2015", title: "Going Green", description: "Achieved LEED Gold certification for sustainable operations.", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&h=400&fit=crop&q=80" },
  { year: "2024", title: "A New Chapter", description: "Celebrating nearly four decades with a modern refresh.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80" },
];

export default function OurStoryV2() {
  return (
    <V2Layout>
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Since 1985</p>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Our Story
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed">
              For nearly four decades, Maple Hotel has been a beacon of luxury and comfort. What began as a small boutique property has grown into one of the region's most celebrated destinations.
            </p>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=700&h=500&fit=crop&q=80" alt="Hotel history" className="w-full h-[400px] object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Our Journey</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Milestones</h2>
          </div>
          {timeline.map((t, i) => (
            <div key={t.year} className={`grid lg:grid-cols-2 gap-12 items-center mb-20 last:mb-0 ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <img src={t.image} alt={t.title} className="w-full h-[300px] object-cover" />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-5xl font-bold text-amber-700/20" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{t.year}</span>
                <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-4" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{t.title}</h3>
                <p className="text-gray-500 leading-relaxed">{t.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </V2Layout>
  );
}
