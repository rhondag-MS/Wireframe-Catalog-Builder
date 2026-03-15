import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h3 className="text-3xl font-bold tracking-[0.15em] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              MAPLE
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Where luxury meets comfort. An extraordinary experience awaits in the heart of the city.
            </p>
            <div className="flex gap-6">
              {["Facebook", "Twitter", "Instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition"
                >
                  {social.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">Explore</h4>
            <ul className="space-y-3">
              {["About", "Rooms", "Dining", "Meetings", "Gallery", "Specials"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-500 hover:text-white transition">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">Contact</h4>
            <div className="space-y-4 text-sm text-gray-500">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-700" />
                408-200-2211
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-700" />
                info@maplehotel.com
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-700 mt-0.5" />
                123 Main Street, San Jose, CA 95113
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-4">Exclusive offers delivered to your inbox.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-gray-900 border border-gray-800 px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-700"
              />
              <button className="bg-amber-700 px-4 py-2.5 hover:bg-amber-600 transition">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">&copy; 2026 Maple Hotel. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
