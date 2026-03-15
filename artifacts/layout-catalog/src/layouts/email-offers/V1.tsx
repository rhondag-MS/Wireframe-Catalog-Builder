import V1Layout from "../shared/V1Layout";
import { Mail, Gift, Tag, Bell } from "lucide-react";

const benefits = [
  { icon: Gift, title: "Exclusive Deals", description: "Members-only rates and packages not available anywhere else." },
  { icon: Tag, title: "Early Access", description: "Be the first to know about seasonal promotions and flash sales." },
  { icon: Bell, title: "Event Invitations", description: "Priority invitations to special events, tastings, and celebrations." },
  { icon: Mail, title: "Travel Tips", description: "Curated local recommendations and insider travel guides." },
];

export default function EmailOffersV1() {
  return (
    <V1Layout>
      <section className="relative w-full h-[350px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1440&h=500&fit=crop&q=80" alt="Hotel pool" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Email Offers</h1>
            <p className="text-white/80 text-lg">Sign up for exclusive deals and updates</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Mail className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Join Our Mailing List</h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-8">
            Stay connected with Maple Hotel and receive exclusive offers, travel inspiration, and insider updates delivered directly to your inbox.
          </p>
          <form className="max-w-md mx-auto space-y-4">
            <input type="text" placeholder="Full Name" className="border border-gray-300 rounded px-4 py-2.5 text-sm w-full" />
            <input type="email" placeholder="Email Address" className="border border-gray-300 rounded px-4 py-2.5 text-sm w-full" />
            <button type="button" className="w-full bg-primary text-white px-8 py-2.5 text-sm font-medium rounded">Subscribe</button>
            <p className="text-xs text-gray-500">By subscribing you agree to our Privacy Policy. Unsubscribe at any time.</p>
          </form>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-center text-gray-900 mb-10">Subscriber Benefits</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="text-center bg-white p-6 rounded-lg border border-gray-100">
                <b.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </V1Layout>
  );
}
