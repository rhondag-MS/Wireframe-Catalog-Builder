import { X, Play } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import type { HoleData } from "./holeData";

interface HoleModalProps {
  hole: HoleData;
  onClose: () => void;
  headingColor?: string;
  accentColor?: string;
  linkColor?: string;
}

export default function HoleModal({
  hole,
  onClose,
  headingColor = "#2D3B2D",
  accentColor = "#2D3B2D",
  linkColor = "#2D3B2D",
}: HoleModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white w-full max-w-[900px] shadow-2xl flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-black/40 hover:bg-black/60 text-white rounded-full transition"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="md:w-[55%] relative bg-black">
          {isPlaying ? (
            <div className="w-full aspect-video bg-black flex items-center justify-center">
              <video
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
                autoPlay
                controls
                className="w-full h-full object-cover"
                poster={hole.videoThumbnail}
              />
            </div>
          ) : (
            <div
              className="relative w-full aspect-video cursor-pointer group"
              onClick={() => setIsPlaying(true)}
            >
              <img
                src={hole.videoThumbnail}
                alt={`Hole ${hole.number} drone view`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <Play className="w-7 h-7 ml-1" style={{ color: accentColor }} fill={accentColor} />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
                01:08
              </div>
            </div>
          )}
        </div>

        <div className="md:w-[45%] p-8 md:p-10 flex flex-col justify-center">
          <h2
            className="text-4xl md:text-5xl mb-4 italic"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: headingColor }}
          >
            Hole {hole.number}
          </h2>
          <p className="text-sm font-bold text-gray-800 mb-4">
            Par {hole.par} | Handicap {hole.handicap}
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-2">
            {hole.yards} yards
          </p>
          <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
            {hole.description}
          </p>
          <a
            href="#"
            className="text-sm font-bold tracking-wider hover:underline transition"
            style={{ color: linkColor }}
          >
            View Scorecard
          </a>
        </div>
      </div>
    </div>
  );
}
