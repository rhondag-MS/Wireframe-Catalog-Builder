const galleries = [
  {
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop&q=80",
    title: "Luxurious Suites",
    subtitle: "Premium Comfort",
    description: "Spacious suites with premium bedding, elegant furnishings, and breathtaking views.",
  },
  {
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop&q=80",
    title: "Rooftop Lounge",
    subtitle: "Exclusive Experience",
    description: "Panoramic city views, curated cocktails, and light bites under the stars.",
  },
  {
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop&q=80",
    title: "Wellness Center",
    subtitle: "Rejuvenate & Restore",
    description: "Full-service spa with massages, facials, and holistic treatments.",
  },
];

export default function GalleryScroll() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8 mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Discover</p>
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          Hotel Highlights
        </h2>
      </div>
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 px-8 pb-4" style={{ width: "max-content" }}>
          {galleries.map((item) => (
            <div key={item.title} className="w-[380px] flex-shrink-0 group">
              <div className="overflow-hidden rounded-sm mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[280px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-1">{item.subtitle}</p>
              <h3 className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                {item.title}
              </h3>
              <p className="text-sm text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
