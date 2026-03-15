import { useState } from "react";
import { Phone, Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  { label: "Home", href: "#" },
  {
    label: "About Us",
    href: "#",
    children: [
      "About & Amenities",
      "Contact & Location",
      "Our Story",
      "FAQs",
      "Pet Friendly",
      "Accessibility",
      "Spa",
    ],
  },
  {
    label: "Rooms",
    href: "#",
    children: ["Rooms Overview", "Room Details", "Accessible Room"],
  },
  {
    label: "Dining",
    href: "#",
    children: ["Dining Overview", "Restaurant Detail", "Private Dining"],
  },
  {
    label: "Meetings",
    href: "#",
    children: ["Meetings Overview", "Venues & Capacity", "Event Services"],
  },
  { label: "Specials", href: "#" },
  { label: "Gallery", href: "#" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 text-gray-500 text-sm">
            <Phone className="w-4 h-4" />
            <span>408-200-2211</span>
          </a>

          <div className="flex-1 flex justify-center">
            <a href="#" className="text-xl font-serif font-bold tracking-wide text-gray-900">
              MAPLE HOTEL
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:inline-flex bg-primary text-primary-foreground px-5 py-2 text-sm font-medium rounded">
              Book Now
            </button>
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <nav className="hidden md:block border-t border-gray-100">
          <ul className="flex items-center justify-center gap-1 py-2">
            {navItems.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm text-gray-700 hover:text-primary transition-colors"
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-3 h-3" />}
                </a>
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 bg-white shadow-lg rounded-md border border-gray-100 py-2 min-w-[200px] z-50">
                    {item.children.map((child) => (
                      <a
                        key={child}
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-primary"
                      >
                        {child}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block py-2 text-sm text-gray-700 hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <button className="mt-4 w-full bg-primary text-primary-foreground px-5 py-2 text-sm font-medium rounded">
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}
