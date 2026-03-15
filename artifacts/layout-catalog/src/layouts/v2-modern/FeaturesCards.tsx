import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility } from "lucide-react";

const features = [
  { icon: Wifi, title: "Complimentary WiFi", description: "High-speed internet throughout the hotel and in all guest rooms." },
  { icon: Car, title: "Valet Parking", description: "Convenient valet parking services available for all guests." },
  { icon: Dumbbell, title: "Fitness Center", description: "24/7 fitness center with state-of-the-art equipment." },
  { icon: UtensilsCrossed, title: "Fine Dining", description: "Award-winning restaurant with local and international cuisine." },
  { icon: Waves, title: "Pool & Spa", description: "Heated outdoor pool and full-service spa for relaxation." },
  { icon: Accessibility, title: "Accessible Rooms", description: "ADA-compliant rooms and facilities for all guests." },
];

const moreAmenities = [
  "24-hour room service",
  "Business center",
  "Concierge services",
  "Laundry & dry cleaning",
  "Airport shuttle",
  "Pet-friendly rooms",
];

export default function FeaturesCards() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">What We Offer</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Features &<br />Amenities
            </h2>
            <p className="text-gray-500 mb-8">
              Every detail has been thoughtfully considered to make your stay exceptional.
            </p>
            <div className="space-y-2">
              {moreAmenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-1 h-1 bg-amber-700 rounded-full" />
                  {amenity}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group p-6 border border-gray-100 hover:border-amber-700/20 hover:shadow-lg transition-all duration-300 rounded-sm"
              >
                <feature.icon className="w-8 h-8 text-amber-700 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-base font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
