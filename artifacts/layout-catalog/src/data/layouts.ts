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
    id: "about-amenities",
    pageName: "About & Amenities",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/about-amenities",
    versions: [
      {
        id: "aspen",
        name: "Aspen Signature",
        description: "Boutique & storytelling style with warm editorial feel, numbered chapters, cream tones, and intimate narrative content that tells the property's story.",
        tags: ["Boutique", "Storytelling", "Editorial", "Warm", "Intimate"],
      },
      {
        id: "maple",
        name: "Maple Signature",
        description: "Classic & formal layout with navy & gold palette, uppercase tracking, serif fonts, ruled dividers, and refined structured navigation.",
        tags: ["Classic", "Formal", "Luxury", "Serif", "Structured"],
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
        description: "Modern & minimalist urban style with centered serif logo, dramatic city skyline hero, clean black & white header, and sophisticated grid content.",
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
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Two-column layout with map placeholder and contact form side by side. Department contacts in accordion below. Hero banner with overlay title.",
        tags: ["Two-Column", "Contact Form", "Accordion", "Map"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Clean editorial layout with department contact cards, inline map, and a streamlined form. No hero — content-first approach.",
        tags: ["Modern", "Card Grid", "Content-First", "Minimal"],
      },
    ],
  },
  {
    id: "our-story",
    pageName: "Our Story",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/our-story",
    versions: [
      {
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Hero banner, tab-based timeline with year buttons, and a vertical timeline with alternating image/text blocks.",
        tags: ["Timeline", "Tabs", "Alternating Layout", "Hero"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Split-screen intro with large serif headings, then a clean milestone section with alternating image/text and oversized year numbers.",
        tags: ["Modern", "Split Intro", "Milestones", "Serif"],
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
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Sidebar navigation with category filters, search bar, and accordion FAQ list. Category labels on each question. Hero banner header.",
        tags: ["Sidebar Nav", "Search", "Categories", "Accordion"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Centered layout with pill-style category tabs, minimal accordion, and a 'Still have questions?' CTA section. No hero — clean and focused.",
        tags: ["Modern", "Pill Tabs", "Centered", "CTA Block"],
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
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Hero banner, intro text, policy cards in grid, zigzag image/guidelines section, and pet FAQ accordion.",
        tags: ["Hero Banner", "Policy Cards", "Zigzag", "FAQ"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Split-screen hero with pet icon badge, policy stats cards, image/checklist guidelines, and minimal FAQ section.",
        tags: ["Modern", "Split Hero", "Stats Cards", "Checklist"],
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
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Hero banner with icon, intro text, accordion-based feature categories, and a contact CTA section.",
        tags: ["Hero Banner", "Accordion", "CTA", "Categories"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Dark hero section with icon badge, then a 2x2 card grid showing accessibility features by category. Clean and scannable.",
        tags: ["Modern", "Dark Hero", "Card Grid", "Scannable"],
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
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Hero banner, centered signup form with icon, and a 4-column subscriber benefits grid below.",
        tags: ["Hero Banner", "Centered Form", "Benefits Grid"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Full-height split-screen with signup form on the left and lifestyle image on the right. Benefits cards below.",
        tags: ["Modern", "Split Screen", "Full Height", "Cards"],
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
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Hero banner, intro text, icon-list business amenities, zigzag executive room section, and FAQ accordion.",
        tags: ["Hero Banner", "Icon List", "Zigzag", "FAQ"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Split-screen hero with icon badge, 4-column services grid, image/checklist executive rooms, and corporate CTA.",
        tags: ["Modern", "Split Hero", "Services Grid", "Checklist"],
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
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Full hero image, intro text, 2x2 services grid with prices, 3-column package cards with booking, and FAQ accordion.",
        tags: ["Hero Banner", "Services Grid", "Package Cards", "FAQ"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Split-screen hero, 4-column services with hover effects, dark-mode pricing section with featured package, and zigzag facilities.",
        tags: ["Modern", "Split Hero", "Dark Pricing", "Hover Effects"],
      },
    ],
  },
  {
    id: "golf",
    pageName: "Golf",
    sourceUrl: "https://maple-2024.web4cms.milestoneinternet.info/golf/golf",
    versions: [
      {
        id: "original",
        name: "Original Wireframe",
        description: "The original wireframe page embedded directly for side-by-side comparison with recreated layouts.",
        tags: ["Wireframe", "Reference", "Original"],
        isIframe: true,
      },
      {
        id: "v1-original",
        name: "Version A — Classic",
        description: "Hero banner, intro text, 2x2 course highlights grid, and 3-column experience cards with pricing and images.",
        tags: ["Hero Banner", "Highlights Grid", "Experience Cards"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern",
        description: "Cinematic full-bleed hero with gradient overlay, 4-column highlights, and hover-zoom experience gallery cards.",
        tags: ["Modern", "Cinematic Hero", "Gradient Overlay", "Hover Zoom"],
      },
    ],
  },
];
