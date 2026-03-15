export default function HeroSection() {
  return (
    <section className="min-h-[85vh] grid lg:grid-cols-2">
      <div className="flex items-center px-8 lg:px-16 py-16">
        <div className="max-w-lg">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-6">Welcome to Maple Hotel</p>
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Where Luxury<br />
            <span className="text-amber-700">Meets Comfort</span>
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            An unparalleled blend of modern luxury and timeless elegance, nestled in the heart of the city.
            Every detail crafted for an extraordinary stay.
          </p>
          <div className="flex gap-4">
            <button className="bg-gray-900 text-white px-8 py-3 text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition">
              Explore
            </button>
            <button className="border-2 border-gray-900 text-gray-900 px-8 py-3 text-sm uppercase tracking-widest font-medium hover:bg-gray-900 hover:text-white transition">
              Book Now
            </button>
          </div>
        </div>
      </div>
      <div className="relative min-h-[400px] lg:min-h-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&h=1000&fit=crop"
          alt="Hotel exterior view"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent lg:bg-gradient-to-l" />
      </div>
    </section>
  );
}
