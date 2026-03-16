import { useState } from "react";
import { holes, holePositions, type HoleData } from "./holeData";

interface CourseMapProps {
  onHoleClick: (hole: HoleData) => void;
  markerColor: string;
  courseName?: string;
  courseSubtitle?: string;
  nameColor?: string;
  subtitleColor?: string;
}

export default function CourseMap({
  onHoleClick,
  markerColor,
  courseName = "Hotel Escape",
  courseSubtitle = "CHAMPIONSHIP GOLF COURSE",
  nameColor = "#2D3B2D",
  subtitleColor = "#666",
}: CourseMapProps) {
  const [hoveredHole, setHoveredHole] = useState<number | null>(null);

  return (
    <div className="relative">
      <div className="text-center mb-6">
        <p className="text-2xl italic" style={{ fontFamily: "'Playfair Display', Georgia, serif", color: nameColor }}>
          {courseName}
        </p>
        <p className="text-[10px] tracking-[0.35em] uppercase mt-1" style={{ color: subtitleColor }}>
          {courseSubtitle}
        </p>
      </div>

      <div
        className="relative w-full rounded-2xl overflow-hidden shadow-xl"
        style={{ aspectRatio: "16 / 9" }}
      >
        <img
          src={`${import.meta.env.BASE_URL}golf-course-aerial.png`}
          alt="Aerial view of championship golf course"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

        {holes.map((hole) => {
          const pos = holePositions[hole.number - 1];
          const isHovered = hoveredHole === hole.number;

          return (
            <button
              key={hole.number}
              onClick={() => onHoleClick(hole)}
              onMouseEnter={() => setHoveredHole(hole.number)}
              onMouseLeave={() => setHoveredHole(null)}
              className="absolute cursor-pointer focus:outline-none"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: "translate(-50%, -100%)",
                zIndex: isHovered ? 50 : 10,
              }}
              aria-label={`Hole ${hole.number} – Par ${hole.par}, ${hole.yards} yards`}
            >
              <div className="flex flex-col items-center">
                {isHovered && (
                  <div
                    className="absolute whitespace-nowrap px-3 py-1.5 rounded-lg shadow-xl text-[11px] font-semibold tracking-wide"
                    style={{
                      bottom: "calc(100% + 6px)",
                      left: "50%",
                      transform: "translateX(-50%)",
                      backgroundColor: "rgba(0,0,0,0.85)",
                      color: "#fff",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    Par {hole.par} &middot; {hole.yards} yds
                    <div
                      className="absolute left-1/2 -translate-x-1/2 w-0 h-0"
                      style={{
                        top: "100%",
                        borderLeft: "5px solid transparent",
                        borderRight: "5px solid transparent",
                        borderTop: "5px solid rgba(0,0,0,0.85)",
                      }}
                    />
                  </div>
                )}

                <div
                  className="rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    width: "clamp(26px, 3.5vw, 34px)",
                    height: "clamp(26px, 3.5vw, 34px)",
                    backgroundColor: isHovered ? markerColor : "rgba(255,255,255,0.92)",
                    border: `2.5px solid ${markerColor}`,
                    boxShadow: isHovered
                      ? `0 4px 20px ${markerColor}80, 0 0 0 4px ${markerColor}30`
                      : "0 2px 8px rgba(0,0,0,0.3)",
                    transform: isHovered ? "scale(1.2)" : "scale(1)",
                  }}
                >
                  <span
                    className="font-bold leading-none"
                    style={{
                      fontSize: "clamp(10px, 1.4vw, 13px)",
                      color: isHovered ? "#fff" : markerColor,
                    }}
                  >
                    {hole.number}
                  </span>
                </div>

                <div
                  className="transition-all duration-200"
                  style={{
                    width: "2px",
                    height: isHovered ? "10px" : "6px",
                    backgroundColor: markerColor,
                    opacity: 0.8,
                  }}
                />
                <div
                  className="rounded-full"
                  style={{
                    width: "6px",
                    height: "3px",
                    backgroundColor: "rgba(0,0,0,0.35)",
                  }}
                />
              </div>
            </button>
          );
        })}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white/90 text-[11px] tracking-wider px-5 py-2 rounded-full">
          Click any hole to explore
        </div>
      </div>
    </div>
  );
}
