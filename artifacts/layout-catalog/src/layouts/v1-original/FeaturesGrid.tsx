import { Wifi, Car, Dumbbell, UtensilsCrossed, Waves, Accessibility } from "lucide-react";

const features = [
  { icon: Wifi, title: "Complimentary WiFi", description: "High-speed internet access throughout the hotel and in all guest rooms." },
  { icon: Car, title: "Valet Parking", description: "Convenient valet parking services available for all guests during their stay." },
  { icon: Dumbbell, title: "Fitness Center", description: "State-of-the-art fitness center open 24/7 with modern equipment." },
  { icon: UtensilsCrossed, title: "Fine Dining", description: "Award-winning restaurant serving local and international cuisine." },
  { icon: Waves, title: "Pool & Spa", description: "Heated outdoor pool and full-service spa for ultimate relaxation." },
  { icon: Accessibility, title: "Accessible Rooms", description: "ADA-compliant rooms and facilities for guests with special needs." },
];

const moreAmenities = [
  "24-hour room service",
  "Business center",
  "Concierge services",
  "Laundry & dry cleaning",
  "Airport shuttle",
  "Pet-friendly rooms",
];

export default function FeaturesGrid() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-center text-gray-900 mb-12">
          Features and Amenities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">More Room Amenities</h3>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mx-auto">
            {moreAmenities.map((amenity) => (
              <li key={amenity} className="flex items-center gap-2 text-sm text-gray-600">
                <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                {amenity}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
