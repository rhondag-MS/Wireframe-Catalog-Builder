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

      <div className="relative w-full">
        <img
          src={`${import.meta.env.BASE_URL}golf-course-map.png`}
          alt="Golf course aerial map"
          className="w-full h-auto block"
          draggable={false}
        />

        {holes.map((hole) => {
          const pos = holePositions[hole.number - 1];
          return (
            <button
              key={hole.number}
              onClick={() => onHoleClick(hole)}
              className="absolute rounded-full transition-all cursor-pointer hover:ring-2 hover:ring-offset-1 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-1"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: "translate(-50%, -50%)",
                width: "clamp(26px, 4vw, 38px)",
                height: "clamp(26px, 4vw, 38px)",
                backgroundColor: "transparent",
                ringColor: markerColor,
                ["--tw-ring-color" as string]: markerColor,
              }}
              aria-label={`Hole ${hole.number} – Par ${hole.par}, ${hole.yards} yards`}
            />
          );
        })}
      </div>
    </div>
  );
}
