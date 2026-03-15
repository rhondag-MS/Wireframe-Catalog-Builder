import V2Layout from "../shared/V2Layout";
import { Droplets, Heart, Leaf, Sun } from "lucide-react";

const services = [
  { icon: Droplets, title: "Hydrotherapy", description: "Mineral baths, steam rooms, and cold plunge pools.", price: "From $120" },
  { icon: Heart, title: "Massage Therapy", description: "Swedish, deep tissue, hot stone, and aromatherapy.", price: "From $150" },
  { icon: Leaf, title: "Body Treatments", description: "Scrubs, wraps, and masks with organic products.", price: "From $100" },
  { icon: Sun, title: "Facial Treatments", description: "Anti-aging, hydrating, and brightening facials.", price: "From $130" },
];

const packages = [
  { name: "Half-Day Retreat", duration: "4 hours", price: "$350", includes: ["Aromatherapy massage", "Custom facial", "Light spa lunch", "Pool & sauna access"] },
  { name: "Full-Day Escape", duration: "8 hours", price: "$600", includes: ["Choice of massage", "Body treatment", "Custom facial", "Full lunch", "Pool access", "Relaxation room"] },
  { name: "Couples Package", duration: "3 hours", price: "$500", includes: ["Side-by-side massage", "Champagne toast", "Private soaking tub", "Pool access"] },
];

export default function SpaV2() {
  return (
    <V2Layout>
      <section className="grid lg:grid-cols-2 min-h-[80vh]">
        <div className="flex items-center px-8 lg:px-16 py-16">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-6">Wellness & Relaxation</p>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              The Maple<br /><span className="text-amber-700">Spa</span>
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              A curated menu of treatments designed to restore balance and rejuvenate from head to toe.
            </p>
            <div className="flex gap-4">
              <button className="bg-gray-900 text-white px-8 py-3 text-xs uppercase tracking-widest font-medium">Book Treatment</button>
              <button className="border-2 border-gray-900 text-gray-900 px-8 py-3 text-xs uppercase tracking-widest font-medium">View Menu</button>
            </div>
          </div>
        </div>
        <div className="relative min-h-[400px]">
          <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=900&fit=crop&q=80" alt="Spa" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Treatments</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Our Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="group p-6 border border-gray-100 hover:border-amber-700/20 hover:shadow-lg transition-all">
                <s.icon className="w-8 h-8 text-amber-700 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{s.description}</p>
                <p className="text-sm font-medium text-amber-700">{s.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-400 mb-4">Packages</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Spa Experiences</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((p, idx) => (
              <div key={p.name} className={`p-8 ${idx === 1 ? "bg-amber-700 text-white" : "bg-gray-800"}`}>
                <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{p.name}</h3>
                <p className={`text-sm mb-4 ${idx === 1 ? "text-amber-200" : "text-gray-400"}`}>{p.duration}</p>
                <p className="text-3xl font-bold mb-6">{p.price}</p>
                <ul className="space-y-2 mb-8">
                  {p.includes.map((item) => (
                    <li key={item} className={`text-sm flex items-center gap-2 ${idx === 1 ? "text-amber-100" : "text-gray-300"}`}>
                      <span className={`w-1 h-1 rounded-full ${idx === 1 ? "bg-amber-300" : "bg-amber-700"}`} />{item}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2.5 text-xs uppercase tracking-widest font-medium transition ${idx === 1 ? "bg-white text-amber-700" : "bg-amber-700 text-white hover:bg-amber-600"}`}>
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">The Space</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Facilities</h2>
            <p className="text-gray-500 mb-6">Our 10,000 sq ft spa features indoor and outdoor relaxation areas, a meditation garden, and state-of-the-art treatment rooms.</p>
            {["Indoor heated pool", "Eucalyptus steam room", "Finnish sauna", "Cold plunge pool", "Meditation garden", "Relaxation lounge"].map((f) => (
              <div key={f} className="flex items-center gap-3 py-2 text-sm text-gray-600">
                <span className="w-1 h-1 bg-amber-700 rounded-full" />{f}
              </div>
            ))}
          </div>
          <img src="https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=600&h=450&fit=crop&q=80" alt="Spa facilities" className="w-full h-[400px] object-cover" />
        </div>
      </section>
    </V2Layout>
  );
}
