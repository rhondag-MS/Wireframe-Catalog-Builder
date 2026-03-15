import { Accessibility, Check } from "lucide-react";

const features = [
  "ADA-compliant guest rooms",
  "Roll-in showers & lowered fixtures",
  "Visual alarms & TTY devices",
  "Ramp access throughout property",
  "Accessible parking available",
  "Service animals welcome",
];

export default function AccessibilitySection() {
  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-700/20 rounded-full flex items-center justify-center">
                <Accessibility className="w-6 h-6 text-amber-400" />
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-400">Inclusive Stay</p>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Hotel Accessibility
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              We are committed to providing an inclusive and welcoming experience for all guests.
              Our staff is trained to assist guests with mobility, visual, and hearing needs.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-sm overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop"
              alt="Accessible hotel room"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
