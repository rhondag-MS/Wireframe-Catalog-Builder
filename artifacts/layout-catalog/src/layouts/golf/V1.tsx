import V1Layout from "../shared/V1Layout";
import { Flag, Sun, Trophy, Users } from "lucide-react";

const highlights = [
  { icon: Flag, title: "18-Hole Championship Course", description: "Our par-72 course stretches across 7,200 yards of meticulously maintained fairways and greens." },
  { icon: Sun, title: "Year-Round Play", description: "With over 300 days of sunshine, our course offers perfect playing conditions throughout the year." },
  { icon: Trophy, title: "PGA-Quality Greens", description: "Bentgrass greens maintained to PGA Tour standards for a premium putting experience." },
  { icon: Users, title: "Expert Instruction", description: "PGA-certified professionals offering private lessons, group clinics, and video swing analysis." },
];

const experiences = [
  { title: "Morning Tee Times", description: "Beat the crowds with early morning tee times. Coffee and pastries included.", price: "From $85", image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=400&h=300&fit=crop&q=80" },
  { title: "Twilight Golf", description: "Play the back nine as the sun sets. Includes a drink at the clubhouse.", price: "From $55", image: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=400&h=300&fit=crop&q=80" },
  { title: "Golf & Stay Package", description: "Two nights in a premium room plus two rounds of golf with cart.", price: "From $450", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop&q=80" },
];

export default function GolfV1() {
  return (
    <V1Layout>
      <section className="relative w-full h-[400px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1440&h=600&fit=crop&q=80" alt="Golf course" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">The Maple Golf Club</h1>
            <p className="text-white/80 text-lg">Championship golf in the heart of Silicon Valley</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-widest text-primary mb-4">An Exceptional Course</p>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">World-Class Golf</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Set against a backdrop of rolling hills and ancient oaks, our championship course offers a challenging yet enjoyable experience for golfers of all skill levels.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Course Highlights</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="bg-white rounded-lg p-6 border border-gray-100 flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <h.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{h.title}</h3>
                  <p className="text-gray-600 text-sm">{h.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Golf Experiences</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {experiences.map((e) => (
              <div key={e.title} className="border border-gray-200 rounded-lg overflow-hidden">
                <img src={e.image} alt={e.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{e.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{e.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-medium text-sm">{e.price}</span>
                    <button className="text-sm text-primary hover:underline">Book Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </V1Layout>
  );
}
