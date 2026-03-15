import { Accessibility } from "lucide-react";

export default function AccessibilitySection() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=500&fit=crop"
              alt="Accessible hotel room"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Accessibility className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-serif font-bold text-gray-900">Hotel Accessibility</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              We are committed to providing an inclusive and welcoming experience for all guests.
              Our property features ADA-compliant rooms, accessible common areas, and assistive services to ensure
              every visitor enjoys a comfortable and memorable stay.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our staff is trained to assist guests with mobility, visual, and hearing needs.
              Please contact our accessibility coordinator for any special arrangements prior to your arrival.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
