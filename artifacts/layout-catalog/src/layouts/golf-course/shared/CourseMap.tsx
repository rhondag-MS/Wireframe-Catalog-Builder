import { holes, holePositions, type HoleData } from "./holeData";

interface CourseMapProps {
  onHoleClick: (hole: HoleData) => void;
  markerColor: string;
  markerTextColor?: string;
  courseName?: string;
  courseSubtitle?: string;
  nameColor?: string;
  subtitleColor?: string;
}

export default function CourseMap({
  onHoleClick,
  markerColor,
  markerTextColor = "white",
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

      <div className="relative w-full" style={{ paddingBottom: "75%" }}>
        <svg
          viewBox="0 0 1000 750"
          className="absolute inset-0 w-full h-full"
          style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
        >
          <rect width="1000" height="750" fill="#f0ede4" rx="6" />

          <path
            d="M180,135 C260,60 420,40 540,55 C660,35 780,55 845,125 C895,210 880,340 860,440 C880,520 845,610 765,660 C660,710 520,720 395,700 C290,685 200,640 165,575 C130,505 120,390 140,285 C125,200 150,160 180,135Z"
            fill="#8cb87a"
            fillOpacity="0.3"
          />

          <path
            d="M235,180 C300,120 435,100 535,112 C635,95 745,112 800,170 C840,240 830,355 815,430 C830,490 805,565 745,610 C660,650 535,660 430,650 C350,640 265,605 235,550 C210,485 200,385 215,305 C205,235 220,200 235,180Z"
            fill="#9ec98e"
            fillOpacity="0.25"
          />

          <path d="M505,370 C510,400 512,450 510,502" stroke="#7ab868" strokeWidth="22" strokeLinecap="round" fill="none" opacity="0.3" />
          <path d="M480,370 C460,385 445,395 430,405" stroke="#7ab868" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M420,350 C400,340 385,330 370,315" stroke="#7ab868" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M440,480 C442,510 443,540 440,570" stroke="#7ab868" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3" />
          <path d="M540,440 C555,480 575,530 600,585" stroke="#7ab868" strokeWidth="22" strokeLinecap="round" fill="none" opacity="0.3" />
          <path d="M500,370 C500,340 500,320 500,330" stroke="#7ab868" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M350,400 C340,380 330,360 330,405" stroke="#7ab868" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M300,450 C295,470 292,490 290,510" stroke="#7ab868" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3" />
          <path d="M270,400 C260,380 255,370 250,420" stroke="#7ab868" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M370,520 C360,545 355,570 350,623" stroke="#7ab868" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3" />
          <path d="M400,320 C395,290 385,265 400,277" stroke="#7ab868" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M350,250 C335,225 320,200 300,188" stroke="#7ab868" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M420,220 C435,200 450,185 470,172" stroke="#7ab868" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M480,260 C480,240 478,220 470,262" stroke="#7ab868" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M520,250 C535,225 548,200 570,180" stroke="#7ab868" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.25" />
          <path d="M580,320 C600,340 625,350 660,352" stroke="#7ab868" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.3" />

          <ellipse cx="565" cy="295" rx="45" ry="28" fill="#5a9ab5" opacity="0.4" />
          <ellipse cx="340" cy="455" rx="28" ry="18" fill="#5a9ab5" opacity="0.35" />
          <path d="M570,175 Q600,165 620,180 Q610,195 580,190Z" fill="#5a9ab5" opacity="0.3" />

          <circle cx="515" cy="498" r="7" fill="#e3d5a6" opacity="0.5" />
          <circle cx="435" cy="402" r="6" fill="#e3d5a6" opacity="0.5" />
          <circle cx="595" cy="580" r="7" fill="#e3d5a6" opacity="0.5" />
          <circle cx="375" cy="318" r="5" fill="#e3d5a6" opacity="0.5" />
          <circle cx="665" cy="348" r="6" fill="#e3d5a6" opacity="0.5" />

          {[
            [195, 195], [180, 225], [205, 215],
            [165, 320], [155, 345], [175, 335],
            [200, 580], [220, 595], [210, 570],
            [420, 78], [445, 85], [435, 70],
            [700, 108], [720, 120], [710, 95],
            [845, 310], [855, 335], [835, 325],
            [720, 600], [740, 615], [730, 590],
            [460, 270], [475, 280],
            [620, 260], [635, 275],
            [310, 570], [295, 555],
          ].map(([cx, cy], i) => (
            <circle key={`tree-${i}`} cx={cx} cy={cy} r={Math.random() * 4 + 8} fill="#4a7c3f" opacity={0.3 + Math.random() * 0.15} />
          ))}

          <rect x="480" y="395" width="40" height="28" fill="#d4c5a9" rx="3" opacity="0.7" stroke="#b8a88a" strokeWidth="1" />
          <rect x="485" y="400" width="10" height="8" fill="#a0937d" rx="1" opacity="0.5" />
          <rect x="500" y="400" width="10" height="8" fill="#a0937d" rx="1" opacity="0.5" />

          {holes.map((hole) => {
            const pos = holePositions[hole.number - 1];
            const cx = pos.x * 10;
            const cy = pos.y * 7.5;
            return (
              <g
                key={hole.number}
                onClick={() => onHoleClick(hole)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Hole ${hole.number}`}
              >
                <circle cx={cx} cy={cy} r="20" fill="white" opacity="0.9" />
                <circle cx={cx} cy={cy} r="17" fill={markerColor} />
                <text
                  x={cx}
                  y={cy + 5}
                  textAnchor="middle"
                  fill={markerTextColor}
                  fontSize="13"
                  fontWeight="700"
                >
                  {hole.number}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
