export default function HeroSection() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1440&h=640&fit=crop"
        alt="Hotel exterior view"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/20" />
    </section>
  );
}
