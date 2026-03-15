import V2Layout from "../shared/V2Layout";
import { Briefcase, Wifi, Monitor, Coffee, Car, Check } from "lucide-react";

const features = [
  { icon: Wifi, title: "Fiber WiFi", description: "Complimentary high-speed internet everywhere." },
  { icon: Monitor, title: "Business Center", description: "24/7 printing, scanning, and conferencing." },
  { icon: Coffee, title: "Executive Lounge", description: "Breakfast, appetizers, and premium drinks." },
  { icon: Car, title: "Airport Shuttle", description: "Complimentary to/from SJC Airport." },
];

export default function BusinessTravelV2() {
  return (
    <V2Layout>
      <section className="grid lg:grid-cols-2 min-h-[70vh]">
        <div className="flex items-center px-8 lg:px-16 py-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-700/10 rounded-full flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-amber-700" />
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-700">For Professionals</p>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Business<br />Travel
            </h1>
            <p className="text-gray-500 leading-relaxed mb-8">
              Everything you need for a productive and comfortable business trip — from executive suites to 24/7 business services.
            </p>
            <button className="bg-gray-900 text-white px-8 py-3 text-xs uppercase tracking-widest font-medium hover:bg-gray-800 transition">
              Corporate Rates
            </button>
          </div>
        </div>
        <div className="relative min-h-[400px]">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=800&fit=crop&q=80" alt="Business" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Amenities</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Business Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="p-6 border border-gray-100 hover:border-amber-700/20 hover:shadow-lg transition-all text-center">
                <f.icon className="w-8 h-8 text-amber-700 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop&q=80" alt="Executive suite" className="w-full h-[350px] object-cover" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Premium</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Executive Rooms</h2>
            <p className="text-gray-500 mb-6">Designed for productivity with ergonomic workspaces and premium connectivity.</p>
            {["Ergonomic desk and chair", "Dual monitor setup available", "Nespresso coffee machine", "Express laundry service", "Late checkout available"].map((f) => (
              <div key={f} className="flex items-center gap-3 py-2">
                <Check className="w-4 h-4 text-amber-700" />
                <span className="text-sm text-gray-600">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </V2Layout>
  );
}
