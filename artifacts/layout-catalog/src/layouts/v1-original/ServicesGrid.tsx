import { Users, Monitor, CalendarCheck } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Group Concierge",
    description: "Our dedicated concierge team specializes in group travel coordination, ensuring seamless arrangements for corporate retreats, family reunions, and special events.",
    image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=250&fit=crop",
  },
  {
    icon: Monitor,
    title: "Audiovisual",
    description: "State-of-the-art audiovisual equipment and technical support for meetings, presentations, and events of any scale.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop",
  },
  {
    icon: CalendarCheck,
    title: "Event Managers",
    description: "Experienced event managers to help plan and execute your perfect gathering, from intimate dinners to grand celebrations.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=250&fit=crop",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.title} className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <service.icon className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
