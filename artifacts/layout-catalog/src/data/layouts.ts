export interface LayoutVersion {
  id: string;
  name: string;
  description: string;
  tags: string[];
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
        id: "v1-original",
        name: "Version A — Classic Hotel",
        description: "Faithful recreation of the original wireframe layout with a traditional hospitality feel. Full-width hero, icon grid amenities, content slider, awards ribbon, zigzag accessibility section, services grid, and FAQ accordion.",
        tags: ["Traditional", "Full-width Hero", "Icon Grid", "Slider"],
      },
      {
        id: "v2-modern",
        name: "Version B — Modern Boutique",
        description: "A reimagined layout with a split-screen hero, card-based amenities, horizontal scroll gallery, stacked awards, side-by-side accessibility, masonry services grid, and inline FAQ.",
        tags: ["Modern", "Split Hero", "Card Layout", "Masonry"],
      },
    ],
  },
];
