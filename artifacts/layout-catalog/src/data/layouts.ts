export interface LayoutVersion {
  id: string;
  name: string;
  description: string;
  tags: string[];
  isIframe?: boolean;
}

export interface LayoutPage {
  id: string;
  pageName: string;
  sourceUrl: string;
  versions: LayoutVersion[];
}

export const layoutPages: LayoutPage[] = [
  {
    id: "home",
    pageName: "Home",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/",
    versions: [
      {
        id: "maple",
        name: "Maple Signature",
        description: "Classic & formal home page with earth-tone palette (cream, sage, olive, brown, black), full hero slideshow, inline booking bar, adventure cards, featured offer, rooms & suites, events, dining, Instagram gallery, FAQs, testimonials, blogs, and newsletter — matching the reference wireframe structure.",
        tags: ["Classic", "Formal", "Earth-Tone", "Full-Page", "Structured"],
      },
    ],
  },
  {
    id: "about-amenities",
    pageName: "About & Amenities",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/about-amenities",
    versions: [
      {
        id: "aspen",
        name: "Aspen Signature",
        description: "Boutique & storytelling style with warm editorial feel, numbered chapters, soft neutral tones, and intimate narrative content that tells the property's story.",
        tags: ["Boutique", "Storytelling", "Editorial", "Warm", "Intimate"],
      },
      {
        id: "maple",
        name: "Maple Signature",
        description: "Classic & formal layout with dark & warm accent palette, uppercase tracking, ruled dividers, and refined structured navigation.",
        tags: ["Classic", "Formal", "Luxury", "Structured"],
      },
      {
        id: "mahogany",
        name: "Mahogany Signature",
        description: "Immersive & visual-driven design with dark theme, full-bleed images, moving puzzle grid, mix-blend headers, and bold visual impact.",
        tags: ["Immersive", "Visual", "Dark", "Full-Bleed", "Bold"],
      },
      {
        id: "redwood",
        name: "Redwood Signature",
        description: "Modern & minimalist layout with extreme whitespace, full-height hero, light typography, alternating image/text sections, and clean UI.",
        tags: ["Modern", "Minimalist", "Whitespace", "Clean", "Resort"],
      },
      {
        id: "rosewood",
        name: "Rosewood Signature",
        description: "Magazine / grid style with color-coded amenity cards, filter tabs, mosaic hero, award badges, and dense multi-section content display.",
        tags: ["Magazine", "Grid", "Cards", "Dense", "Modern"],
      },
      {
        id: "walnut",
        name: "Walnut Signature",
        description: "Modern & minimalist urban style with centered logo, dramatic city skyline hero, clean contrasting header, and sophisticated grid content.",
        tags: ["Modern", "Minimalist", "Urban", "Sophisticated", "City"],
      },
    ],
  },
  {
    id: "contact-location",
    pageName: "Contact & Location",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/contact-location",
    versions: [
      {
        id: "aspen",
        name: "Aspen Signature",
        description: "Boutique & storytelling style with warm editorial feel, numbered chapters, soft neutral tones, and intimate narrative content.",
        tags: ["Boutique", "Storytelling", "Editorial", "Warm", "Intimate"],
      },
      {
        id: "maple",
        name: "Maple Signature",
        description: "Classic & formal layout with dark & warm accent palette, uppercase tracking, ruled dividers, and refined structured navigation.",
        tags: ["Classic", "Formal", "Luxury", "Structured"],
      },
      {
        id: "mahogany",
        name: "Mahogany Signature",
        description: "Immersive & visual-driven design with dark theme, full-bleed images, gold accents, and bold visual impact.",
        tags: ["Immersive", "Visual", "Dark", "Full-Bleed", "Bold"],
      },
      {
        id: "redwood",
        name: "Redwood Signature",
        description: "Modern & minimalist layout with extreme whitespace, full-height hero, light typography, and clean UI.",
        tags: ["Modern", "Minimalist", "Whitespace", "Clean", "Resort"],
      },
      {
        id: "rosewood",
        name: "Rosewood Signature",
        description: "Magazine / grid style with color-coded contact cards, filter tabs, department directory, and dense multi-section content.",
        tags: ["Magazine", "Grid", "Cards", "Dense", "Modern"],
      },
      {
        id: "walnut",
        name: "Walnut Signature",
        description: "Modern & minimalist urban style with horizontal separators, dramatic hero, clean contrasting header, and sophisticated grid content.",
        tags: ["Modern", "Minimalist", "Urban", "Sophisticated", "City"],
      },
    ],
  },
  {
    id: "our-story",
    pageName: "Our Story",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/our-story",
    versions: [
      {
        id: "aspen",
        name: "Aspen Signature",
        description: "Boutique & storytelling style with numbered chapters, warm editorial feel, and intimate narrative about the hotel's heritage.",
        tags: ["Boutique", "Storytelling", "Editorial", "Warm", "Intimate"],
      },
      {
        id: "maple",
        name: "Maple Signature",
        description: "Classic & formal layout with story slider, vertical timeline, leadership profiles, and refined structured content.",
        tags: ["Classic", "Formal", "Luxury", "Structured"],
      },
      {
        id: "mahogany",
        name: "Mahogany Signature",
        description: "Immersive & visual-driven design with full-bleed hero, mosaic gallery, gold-accented milestones, and dark theme.",
        tags: ["Immersive", "Visual", "Dark", "Full-Bleed", "Bold"],
      },
      {
        id: "redwood",
        name: "Redwood Signature",
        description: "Modern & minimalist layout with extreme whitespace, alternating story blocks, clean timeline, and values grid.",
        tags: ["Modern", "Minimalist", "Whitespace", "Clean", "Resort"],
      },
      {
        id: "rosewood",
        name: "Rosewood Signature",
        description: "Magazine / grid style with color-coded milestone cards, leadership team cards, values grid, and dense content.",
        tags: ["Magazine", "Grid", "Cards", "Dense", "Modern"],
      },
      {
        id: "walnut",
        name: "Walnut Signature",
        description: "Modern & minimalist urban style with horizontal separators, split-column story highlights, values grid, and leadership section.",
        tags: ["Modern", "Minimalist", "Urban", "Sophisticated", "City"],
      },
    ],
  },
  {
    id: "faqs",
    pageName: "FAQs",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/faqs",
    versions: [
      {
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
    ],
  },
  {
    id: "pet-friendly",
    pageName: "Pet Friendly",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/pet-friendly",
    versions: [
      {
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
    ],
  },
  {
    id: "accessibility",
    pageName: "Accessibility",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/accessibility",
    versions: [
      {
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
    ],
  },
  {
    id: "email-offers",
    pageName: "Email Offers",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/email-offers",
    versions: [
      {
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
    ],
  },
  {
    id: "business-travel",
    pageName: "Business Travel",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/business-travel",
    versions: [
      {
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
    ],
  },
  {
    id: "spa",
    pageName: "Spa",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/spa",
    versions: [
      {
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
    ],
  },
  {
    id: "golf",
    pageName: "Golf",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/golf/golf",
    versions: [
      {
        id: "aspen",
        name: "Aspen Signature",
        description: "Boutique & storytelling style with numbered chapters, warm editorial feel, course details, golf packages, and pro shop.",
        tags: ["Boutique", "Storytelling", "Editorial", "Warm", "Intimate"],
      },
      {
        id: "maple",
        name: "Maple Signature",
        description: "Classic & formal layout with course stats cards, instruction section, dark navy packages, and structured amenities grid.",
        tags: ["Classic", "Formal", "Luxury", "Structured"],
      },
      {
        id: "mahogany",
        name: "Mahogany Signature",
        description: "Immersive & visual-driven design with full-screen hero, mosaic gallery, parallax packages, and gold-accented details.",
        tags: ["Immersive", "Visual", "Dark", "Full-Bleed", "Bold"],
      },
      {
        id: "redwood",
        name: "Redwood Signature",
        description: "Modern & minimalist layout with extreme whitespace, alternating feature blocks, clean package cards, and pro shop section.",
        tags: ["Modern", "Minimalist", "Whitespace", "Clean", "Resort"],
      },
      {
        id: "rosewood",
        name: "Rosewood Signature",
        description: "Magazine / grid style with color-coded course stats, amenity cards with photos, package pricing grid, and 19th hole feature.",
        tags: ["Magazine", "Grid", "Cards", "Dense", "Modern"],
      },
      {
        id: "walnut",
        name: "Walnut Signature",
        description: "Modern & minimalist urban style with horizontal separators, split-column highlights, dark green packages, and amenities grid.",
        tags: ["Modern", "Minimalist", "Urban", "Sophisticated", "City"],
      },
    ],
  },
  {
    id: "golf-memberships",
    pageName: "Golf Memberships",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/golf/membership",
    versions: [
      {
        id: "aspen",
        name: "Aspen Signature",
        description: "Boutique & storytelling style with zigzag membership tiers, decorative leaf elements, pricing cards, and nature-inspired green palette.",
        tags: ["Boutique", "Storytelling", "Editorial", "Green", "Golf"],
      },
    ],
  },
  {
    id: "golf-packages",
    pageName: "Golf Packages",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/golf/packages",
    versions: [
      {
        id: "aspen",
        name: "Aspen Signature",
        description: "Zigzag layout with numbered tiers, decorative leaf elements, pricing comparison cards, and nature-inspired green palette.",
        tags: ["Boutique", "Storytelling", "Editorial", "Green", "Golf"],
      },
    ],
  },
  {
    id: "golf-course",
    pageName: "Golf Course",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/golf/golf-course",
    versions: [
      {
        id: "aspen",
        name: "Aspen Signature",
        description: "Boutique & storytelling style with warm editorial feel, numbered hole cards, ranked course section, and salmon CTA.",
        tags: ["Boutique", "Storytelling", "Editorial", "Warm", "Intimate"],
      },
      {
        id: "maple",
        name: "Maple Signature",
        description: "Classic & formal layout with centered intro, zigzag ranked course section, and hole-by-hole cards with serif numbering.",
        tags: ["Classic", "Formal", "Luxury", "Structured"],
      },
      {
        id: "mahogany",
        name: "Mahogany Signature",
        description: "Immersive & visual-driven design with full-screen hero, dark hole cards with gold accents, and parallax ranked section.",
        tags: ["Immersive", "Visual", "Dark", "Full-Bleed", "Bold"],
      },
      {
        id: "redwood",
        name: "Redwood Signature",
        description: "Modern & minimalist layout with extreme whitespace, full-bleed ranked section, and clean hole cards with burnt orange par labels.",
        tags: ["Modern", "Minimalist", "Whitespace", "Clean", "Resort"],
      },
      {
        id: "rosewood",
        name: "Rosewood Signature",
        description: "Magazine / grid style with centered intro, card-based hole explorer, and gold-accented recognition section.",
        tags: ["Magazine", "Grid", "Cards", "Dense", "Modern"],
      },
      {
        id: "walnut",
        name: "Walnut Signature",
        description: "Modern & minimalist urban style with horizontal separators, dark green hole cards, terracotta accents, and ranked course section.",
        tags: ["Modern", "Minimalist", "Urban", "Sophisticated", "City"],
      },
    ],
  },
];
