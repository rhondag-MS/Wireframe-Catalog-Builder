import V2Layout from "../shared/V2Layout";
import { Flag, Sun, Trophy, Users } from "lucide-react";

const highlights = [
  { icon: Flag, title: "18-Hole Championship", description: "Par-72 course across 7,200 yards of pristine fairways." },
  { icon: Sun, title: "Year-Round Play", description: "300+ days of perfect playing conditions." },
  { icon: Trophy, title: "PGA-Quality Greens", description: "Bentgrass greens to Tour standards." },
  { icon: Users, title: "Expert Instruction", description: "PGA pros with private and group lessons." },
];

const experiences = [
  { title: "Morning Tee Times", description: "Early access with coffee and pastries.", price: "From $85", image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=500&h=350&fit=crop&q=80" },
  { title: "Twilight Golf", description: "Back nine at sunset with a clubhouse drink.", price: "From $55", image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=500&h=350&fit=crop&q=80" },
  { title: "Golf & Stay Package", description: "Two nights plus two rounds with cart.", price: "From $450", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=350&fit=crop&q=80" },
];

export default function GolfV2() {
  return (
    <V2Layout>
      <section className="relative min-h-[70vh] flex items-center">
        <img src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1440&h=800&fit=crop&q=80" alt="Golf course" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 py-20">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-400 mb-6">Championship Course</p>
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            The Maple<br />Golf Club
          </h1>
          <p className="text-gray-300 text-lg max-w-lg mb-8">
            Set against rolling hills and ancient oaks — a challenging experience for all skill levels.
          </p>
          <div className="flex gap-4">
            <button className="bg-amber-700 text-white px-8 py-3 text-xs uppercase tracking-widest font-medium hover:bg-amber-600 transition">Book Tee Time</button>
            <button className="border border-white/50 text-white px-8 py-3 text-xs uppercase tracking-widest font-medium hover:bg-white/10 transition">Course Map</button>
          </div>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">The Course</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Highlights</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="p-6 border border-gray-100 hover:border-amber-700/20 hover:shadow-lg transition-all text-center">
                <h.icon className="w-8 h-8 text-amber-700 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">{h.title}</h3>
                <p className="text-sm text-gray-500">{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Play</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Golf Experiences</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {experiences.map((e) => (
              <div key={e.title} className="group">
                <div className="overflow-hidden mb-4">
                  <img src={e.image} alt={e.title} className="w-full h-[250px] object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{e.title}</h3>
                  <span className="text-sm text-amber-700 font-medium">{e.price}</span>
                </div>
                <p className="text-sm text-gray-500">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </V2Layout>
  );
}
