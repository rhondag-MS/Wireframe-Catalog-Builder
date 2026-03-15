import V2Layout from "../shared/V2Layout";
import { Accessibility, Check, Phone } from "lucide-react";

const sections = [
  {
    title: "Guest Rooms",
    features: ["ADA-compliant rooms on every floor", "Roll-in showers with grab bars", "Lowered closet rods and shelves", "Visual alarms and door notifications", "TTY devices available", "Adjustable-height beds"],
  },
  {
    title: "Common Areas",
    features: ["Wheelchair-accessible entrances", "Elevator access to all floors", "Accessible restrooms", "Ramp access at all level changes", "Wide doorways and corridors", "Accessible parking"],
  },
  {
    title: "Dining & Services",
    features: ["Accessible seating in restaurants", "Braille menus available", "Buffet assistance", "Dietary accommodation"],
  },
  {
    title: "Digital Accessibility",
    features: ["WCAG 2.1 AA compliance", "Screen reader compatible", "Keyboard navigable", "High contrast mode"],
  },
];

export default function AccessibilityV2() {
  return (
    <V2Layout>
      <section className="py-20 px-8 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-700/20 rounded-full flex items-center justify-center">
                <Accessibility className="w-6 h-6 text-amber-400" />
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-400">Inclusive Stay</p>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Accessibility
            </h1>
            <p className="text-gray-400 leading-relaxed mb-8">
              We are committed to providing an accessible and welcoming environment for all guests.
              Our property meets or exceeds ADA requirements.
            </p>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Phone className="w-4 h-4 text-amber-400" />
              Call our accessibility coordinator: 408-200-2215
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&h=500&fit=crop&q=80" alt="Accessible room" className="w-full h-[350px] object-cover" />
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Our Commitment</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Accessibility Features</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {sections.map((section) => (
              <div key={section.title} className="p-8 border border-gray-100 hover:border-amber-700/20 hover:shadow-lg transition-all">
                <h3 className="text-xl font-bold text-gray-900 mb-5" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{section.title}</h3>
                <div className="space-y-3">
                  {section.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-amber-700 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </V2Layout>
  );
}
