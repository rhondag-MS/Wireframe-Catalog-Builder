import { Award } from "lucide-react";

const awards = [
  { name: "TripAdvisor Travelers' Choice", year: "2025" },
  { name: "AAA Four Diamond Award", year: "2024" },
  { name: "Forbes Travel Guide", year: "2024" },
  { name: "Condé Nast Top Hotels", year: "2023" },
  { name: "World Luxury Hotel Award", year: "2023" },
];

export default function AwardsSection() {
  return (
    <section className="py-16 px-4 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-serif font-bold text-center mb-4">Awards and Accolades</h2>
        <p className="text-gray-400 text-center mb-12 max-w-xl mx-auto">
          Recognized by leading travel and hospitality organizations for excellence in service and guest experience.
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {awards.map((award) => (
            <div key={award.name} className="text-center w-40">
              <div className="w-16 h-16 mx-auto mb-3 bg-white/10 rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-sm font-medium">{award.name}</p>
              <p className="text-xs text-gray-400 mt-1">{award.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
