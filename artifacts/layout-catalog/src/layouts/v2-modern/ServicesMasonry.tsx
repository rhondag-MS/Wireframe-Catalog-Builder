import { Users, Monitor, CalendarCheck } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Group Concierge",
    description: "Dedicated team for corporate retreats, family reunions, and special group events with seamless coordination.",
    image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=500&h=350&fit=crop",
  },
  {
    icon: Monitor,
    title: "Audiovisual",
    description: "State-of-the-art AV equipment and technical support for meetings and presentations.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=300&fit=crop",
  },
  {
    icon: CalendarCheck,
    title: "Event Managers",
    description: "Experienced event managers for planning and executing gatherings of any scale.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=500&h=300&fit=crop",
  },
];

function ServiceCard({ service, className, imgHeight }: { service: typeof services[0]; className?: string; imgHeight: string }) {
  const Icon = service.icon;
  return (
    <div className={`relative group overflow-hidden rounded-sm ${className || ""}`}>
      <img
        src={service.image}
        alt={service.title}
        className={`w-full ${imgHeight} object-cover group-hover:scale-105 transition-transform duration-500`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 p-6 lg:p-8">
        <Icon className="w-6 h-6 text-amber-400 mb-2" />
        <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          {service.title}
        </h3>
        <p className="text-gray-300 text-xs max-w-sm">{service.description}</p>
      </div>
    </div>
  );
}

export default function ServicesMasonry() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Services</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Event & Meeting Support
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <ServiceCard service={services[0]} imgHeight="h-full min-h-[400px]" />
          <div className="grid gap-6">
            {services.slice(1).map((service) => (
              <ServiceCard key={service.title} service={service} imgHeight="h-[200px]" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
