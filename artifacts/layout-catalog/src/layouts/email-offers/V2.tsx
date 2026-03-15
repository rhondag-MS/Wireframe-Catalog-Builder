import V2Layout from "../shared/V2Layout";
import { Mail, Gift, Tag, Bell, ArrowRight } from "lucide-react";

const benefits = [
  { icon: Gift, title: "Exclusive Deals", description: "Members-only rates and packages." },
  { icon: Tag, title: "Early Access", description: "First to know about promotions." },
  { icon: Bell, title: "Event Invitations", description: "Priority access to special events." },
  { icon: Mail, title: "Travel Tips", description: "Curated local recommendations." },
];

export default function EmailOffersV2() {
  return (
    <V2Layout>
      <section className="min-h-[80vh] grid lg:grid-cols-2">
        <div className="flex items-center px-8 lg:px-16 py-20">
          <div className="max-w-lg">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-6">Stay Connected</p>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Exclusive<br />Email Offers
            </h1>
            <p className="text-gray-500 leading-relaxed mb-10">
              Join our mailing list for members-only deals, travel inspiration, and insider updates from Maple Hotel.
            </p>
            <form className="space-y-4">
              <input type="text" placeholder="Full Name" className="border border-gray-200 px-4 py-3 text-sm w-full focus:outline-none focus:border-amber-700" />
              <input type="email" placeholder="Email Address" className="border border-gray-200 px-4 py-3 text-sm w-full focus:outline-none focus:border-amber-700" />
              <button type="button" className="bg-gray-900 text-white px-8 py-3 text-xs uppercase tracking-widest font-medium hover:bg-gray-800 transition flex items-center gap-2 w-full justify-center">
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-gray-400">Unsubscribe at any time. Privacy Policy applies.</p>
            </form>
          </div>
        </div>
        <div className="relative min-h-[400px]">
          <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=900&fit=crop&q=80" alt="Hotel" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="py-24 px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-amber-700 mb-4">Why Subscribe</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Subscriber Benefits</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 border border-gray-100 hover:border-amber-700/20 hover:shadow-lg transition-all text-center">
                <b.icon className="w-8 h-8 text-amber-700 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-sm text-gray-500">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </V2Layout>
  );
}
