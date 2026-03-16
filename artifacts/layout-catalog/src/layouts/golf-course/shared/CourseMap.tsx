import { useState, useRef, useEffect } from "react";
import { holes, holePositions, type HoleData } from "./holeData";

interface CourseMapProps {
  onHoleClick: (hole: HoleData) => void;
  markerColor: string;
  courseName?: string;
  courseSubtitle?: string;
  nameColor?: string;
  subtitleColor?: string;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  const mapUrl = `${import.meta.env.BASE_URL}golf-course-map.png`;
  const aerialUrl = `${import.meta.env.BASE_URL}golf-course-aerial.png`;

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    (async () => {
      try {
        const [mapImg, aerialImg] = await Promise.all([
          loadImage(mapUrl),
          loadImage(aerialUrl),
        ]);

        if (cancelled) return;

        const w = mapImg.width;
        const h = mapImg.height;
        canvas.width = w;
        canvas.height = h;

        const mapCanvas = document.createElement("canvas");
        mapCanvas.width = w;
        mapCanvas.height = h;
        const mapCtx = mapCanvas.getContext("2d")!;
        mapCtx.drawImage(mapImg, 0, 0, w, h);
        const mapData = mapCtx.getImageData(0, 0, w, h);
        const md = mapData.data;

        const aerialCanvas = document.createElement("canvas");
        aerialCanvas.width = w;
        aerialCanvas.height = h;
        const aerialCtx = aerialCanvas.getContext("2d")!;
        aerialCtx.drawImage(aerialImg, 0, 0, w, h);
        const aerialData = aerialCtx.getImageData(0, 0, w, h);
        const ad = aerialData.data;

        const edgeMap = new Float32Array(w * h);
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = (y * w + x) * 4;
            const cr = md[idx], cg = md[idx + 1], cb = md[idx + 2];
            let maxDiff = 0;
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;
                const ni = ((y + dy) * w + (x + dx)) * 4;
                const diff = Math.abs(cr - md[ni]) + Math.abs(cg - md[ni + 1]) + Math.abs(cb - md[ni + 2]);
                if (diff > maxDiff) maxDiff = diff;
              }
            }
            edgeMap[y * w + x] = Math.min(1, maxDiff / 120);
          }
        }

        const output = ctx.createImageData(w, h);
        const od = output.data;

        for (let i = 0; i < md.length; i += 4) {
          const alpha = md[i + 3];
          if (alpha < 10) {
            od[i + 3] = 0;
            continue;
          }

          const px = (i / 4) % w;
          const py = Math.floor(i / 4 / w);
          const edge = edgeMap[py * w + px];

          const mr = md[i], mg = md[i + 1], mb = md[i + 2];
          const ar = ad[i], ag = ad[i + 1], ab = ad[i + 2];

          const mLum = 0.299 * mr + 0.587 * mg + 0.114 * mb;

          const isYellow = mr > 180 && mg > 160 && mb < 100;
          const isBeige = mr > 200 && mg > 180 && mb > 130 && mb < 200 && mr > mg;
          const isMarker = isYellow || isBeige;

          const isWater = mb > 100 && mb > mr * 1.2 && mb > mg;
          const isDarkGreen = mg > mr && mg > mb && mr < 100 && mg < 120;
          const isLightGreen = mg > mr && mg > mb && mg > 100;
          const isSand = mr > 190 && mg > 170 && mb > 120 && mb < 170 && mr > mb;
          const isPath = mr > 160 && mg > 150 && mb > 140 &&
                         Math.abs(mr - mg) < 25 && Math.abs(mg - mb) < 25;
          const isBuilding = mr > 120 && (mg < 90 || (mr > 160 && mg > 130 && mb > 120));

          const edgeFade = Math.max(0, 1 - edge * 2.5);

          if (isMarker) {
            od[i] = mr;
            od[i + 1] = mg;
            od[i + 2] = mb;
          } else if (isWater) {
            const b = 0.3 * edgeFade;
            od[i]     = Math.round(ar * b + mr * (1 - b));
            od[i + 1] = Math.round(ag * b + mg * (1 - b));
            od[i + 2] = Math.round(ab * b + mb * (1 - b));
          } else if (isDarkGreen) {
            const treeLum = mLum / 255;
            const b = 0.5 * edgeFade;
            const mixed_r = ar * b + mr * (1 - b);
            const mixed_g = ag * b + mg * (1 - b);
            const mixed_b = ab * b + mb * (1 - b);
            const shade = 0.45 + treeLum * 0.55;
            od[i]     = Math.min(255, Math.round(mixed_r * shade));
            od[i + 1] = Math.min(255, Math.round(mixed_g * shade));
            od[i + 2] = Math.min(255, Math.round(mixed_b * shade));
          } else if (isLightGreen) {
            const fairwayLum = mLum / 255;
            const b = 0.45 * edgeFade;
            const boost = 1.2;
            const mixed_r = ar * b + mr * (1 - b);
            const mixed_g = ag * b + mg * (1 - b);
            const mixed_b = ab * b + mb * (1 - b);
            const shade = (0.6 + fairwayLum * 0.55) * boost;
            od[i]     = Math.min(255, Math.round(mixed_r * shade));
            od[i + 1] = Math.min(255, Math.round(mixed_g * shade));
            od[i + 2] = Math.min(255, Math.round(mixed_b * shade));
          } else if (isSand) {
            const b = 0.2 * edgeFade;
            od[i]     = Math.round(ar * b + mr * (1 - b));
            od[i + 1] = Math.round(ag * b + mg * (1 - b));
            od[i + 2] = Math.round(ab * b + mb * (1 - b));
          } else if (isPath) {
            od[i] = mr;
            od[i + 1] = mg;
            od[i + 2] = mb;
          } else if (isBuilding) {
            od[i] = mr;
            od[i + 1] = mg;
            od[i + 2] = mb;
          } else {
            const b = 0.35 * edgeFade;
            od[i]     = Math.round(ar * b + mr * (1 - b));
            od[i + 1] = Math.round(ag * b + mg * (1 - b));
            od[i + 2] = Math.round(ab * b + mb * (1 - b));
          }

          od[i + 3] = alpha;
        }

        ctx.putImageData(output, 0, 0);

        ctx.globalCompositeOperation = "source-atop";
        const grad = ctx.createRadialGradient(w * 0.55, h * 0.3, w * 0.08, w * 0.5, h * 0.5, w * 0.65);
        grad.addColorStop(0, "rgba(255,255,255,0.05)");
        grad.addColorStop(1, "rgba(0,0,0,0.06)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";

        if (!cancelled) setReady(true);
      } catch {
        if (!cancelled) setReady(false);
      }
    })();

    return () => { cancelled = true; };
  }, [mapUrl, aerialUrl]);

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
          src={mapUrl}
          alt="Golf course aerial map"
          className="w-full h-auto block"
          draggable={false}
          style={{ opacity: ready ? 0 : 1, transition: "opacity 0.3s" }}
        />

        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-auto"
          style={{
            opacity: ready ? 1 : 0,
            transition: "opacity 0.5s",
            filter: "saturate(1.15) contrast(1.05) brightness(1.05)",
          }}
        />

        {holes.map((hole) => {
          const pos = holePositions[hole.number - 1];
          if (!pos) return null;
          const isHovered = hoveredHole === hole.number;

          return (
            <button
              key={hole.number}
              onClick={() => onHoleClick(hole)}
              onMouseEnter={() => setHoveredHole(hole.number)}
              onMouseLeave={() => setHoveredHole(null)}
              className="absolute rounded-full cursor-pointer focus:outline-none"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: "translate(-50%, -50%)",
                width: "clamp(26px, 4vw, 38px)",
                height: "clamp(26px, 4vw, 38px)",
                backgroundColor: "transparent",
                zIndex: isHovered ? 50 : 10,
              }}
              aria-label={`Hole ${hole.number} – Par ${hole.par}, ${hole.yards} yards`}
            >
              {isHovered && (
                <div
                  className="absolute whitespace-nowrap px-3 py-1.5 rounded-lg shadow-xl text-[11px] font-semibold tracking-wide"
                  style={{
                    bottom: "calc(100% + 8px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    backgroundColor: "rgba(0,0,0,0.85)",
                    color: "#fff",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  Hole {hole.number} &middot; Par {hole.par} &middot; {hole.yards} yds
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
                className="w-full h-full rounded-full transition-all duration-200"
                style={{
                  boxShadow: isHovered
                    ? `0 0 0 3px ${markerColor}50, 0 0 12px ${markerColor}40`
                    : "none",
                  transform: isHovered ? "scale(1.15)" : "scale(1)",
                  backgroundColor: isHovered ? `${markerColor}15` : "transparent",
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
