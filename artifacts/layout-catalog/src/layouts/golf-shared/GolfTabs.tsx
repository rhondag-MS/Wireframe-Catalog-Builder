import { useLocation } from "wouter";

interface GolfTabsProps {
  activeIndex: number;
  versionId: string;
  activeColor?: string;
  inactiveColor?: string;
  underlineColor?: string;
  className?: string;
}

const tabs = [
  { label: "Overview", pageId: "golf" },
  { label: "Golf Course", pageId: "golf-course" },
  { label: "Golf Memberships", pageId: "golf-memberships" },
  { label: "Golf Packages", pageId: "golf-packages" },
  { label: "Tournaments", pageId: null },
  { label: "Book a Tee Time", pageId: null },
];

export default function GolfTabs({
  activeIndex,
  versionId,
  activeColor = "#2C2418",
  inactiveColor = "#8B7355",
  underlineColor,
  className = "",
}: GolfTabsProps) {
  const [, setLocation] = useLocation();
  const borderColor = underlineColor || activeColor;

  return (
    <div className={`flex items-center gap-10 ${className}`} role="tablist" aria-label="Golf sections">
      {tabs.map((tab, i) => (
        <button
          key={tab.label}
          role="tab"
          aria-selected={i === activeIndex}
          aria-current={i === activeIndex ? "page" : undefined}
          onClick={() => {
            if (tab.pageId && i !== activeIndex) {
              setLocation(`/preview/${tab.pageId}/${versionId}`);
            }
          }}
          className={`py-4 text-[12px] tracking-[0.15em] uppercase transition whitespace-nowrap border-b-2 bg-transparent focus:outline focus:outline-2 focus:outline-[#4F7942] ${
            i === activeIndex
              ? ""
              : "border-transparent cursor-pointer"
          }`}
          style={
            i === activeIndex
              ? { color: activeColor, borderBottomColor: borderColor }
              : { color: inactiveColor }
          }
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
