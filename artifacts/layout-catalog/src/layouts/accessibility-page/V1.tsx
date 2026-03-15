import V1Layout from "../shared/V1Layout";
import { useState } from "react";
import { Accessibility, ChevronDown, Check } from "lucide-react";

const sections = [
  {
    title: "Guest Rooms",
    features: ["ADA-compliant rooms on every floor", "Roll-in showers with grab bars", "Lowered closet rods and shelves", "Visual alarms and door notifications", "TTY devices available upon request", "Adjustable-height beds"],
  },
  {
    title: "Common Areas",
    features: ["Wheelchair-accessible entrances", "Elevator access to all floors", "Accessible restrooms throughout", "Ramp access at all level changes", "Wide doorways and corridors", "Accessible parking spaces"],
  },
  {
    title: "Dining",
    features: ["Accessible seating in all restaurants", "Braille menus available", "Assistance with buffet service", "Dietary accommodation for medical needs"],
  },
  {
    title: "Website Accessibility",
    features: ["WCAG 2.1 AA compliance", "Screen reader compatible", "Keyboard navigable", "Alt text on all images", "Adjustable text sizing", "High contrast mode available"],
  },
];

export default function AccessibilityV1() {
  const [openSection, setOpenSection] = useState<number | null>(0);

  return (
    <V1Layout>
      <section className="relative w-full h-[300px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1440&h=400&fit=crop&q=80" alt="Accessible room" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white flex items-center gap-3">
            <Accessibility className="w-10 h-10" /> Accessibility
          </h1>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Inclusive Hospitality</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            We are committed to providing an accessible and welcoming environment for all guests.
            Our property meets or exceeds ADA requirements, and our staff is trained to assist guests with diverse needs.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Accessibility Features</h2>
          <div className="space-y-3">
            {sections.map((section, i) => (
              <div key={section.title} className="border border-gray-200 rounded-lg bg-white">
                <button onClick={() => setOpenSection(openSection === i ? null : i)} className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="font-medium text-gray-900">{section.title}</span>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openSection === i ? "rotate-180" : ""}`} />
                </button>
                {openSection === i && (
                  <div className="px-6 pb-4">
                    <div className="grid sm:grid-cols-2 gap-2">
                      {section.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-primary flex-shrink-0" /> {f}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Need Assistance?</h2>
          <p className="text-gray-600 mb-6">Contact our accessibility coordinator for special arrangements prior to your arrival.</p>
          <button className="bg-primary text-white px-8 py-2.5 text-sm font-medium rounded">Contact Us</button>
        </div>
      </section>
    </V1Layout>
  );
}
