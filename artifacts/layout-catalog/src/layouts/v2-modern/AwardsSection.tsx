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
    <section className="py-24 px-8">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Recognition</p>
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-16" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          Awards & Accolades
        </h2>
        <div className="space-y-0 divide-y divide-gray-100">
          {awards.map((award) => (
            <div key={award.name} className="flex items-center justify-between py-6 group hover:bg-gray-50 px-6 -mx-6 transition">
              <div className="flex items-center gap-4">
                <Award className="w-6 h-6 text-amber-700" />
                <span className="text-lg font-medium text-gray-900">{award.name}</span>
              </div>
              <span className="text-sm text-gray-400">{award.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
