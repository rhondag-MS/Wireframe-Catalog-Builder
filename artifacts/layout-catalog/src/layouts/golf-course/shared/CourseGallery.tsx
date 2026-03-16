import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const courseImages = [
  {
    src: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1200&h=600&fit=crop&q=80",
    caption: "The pristine 18th fairway at sunrise",
  },
  {
    src: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1200&h=600&fit=crop&q=80",
    caption: "Signature par-3 island green",
  },
  {
    src: "https://images.unsplash.com/photo-1592919505780-303950717480?w=1200&h=600&fit=crop&q=80",
    caption: "Tree-lined fairway on the back nine",
  },
  {
    src: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?w=1200&h=600&fit=crop&q=80",
    caption: "Morning dew on the practice green",
  },
  {
    src: "https://images.unsplash.com/photo-1611374243147-44a702c2d44c?w=1200&h=600&fit=crop&q=80",
    caption: "Lakeside approach on hole 17",
  },
  {
    src: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=1200&h=600&fit=crop&q=80",
    caption: "Sunset over the championship course",
  },
];

interface CourseGalleryProps {
  accentColor?: string;
  captionColor?: string;
  arrowBg?: string;
  arrowColor?: string;
  dotActiveColor?: string;
  dotInactiveColor?: string;
}

export default function CourseGallery({
  accentColor = "#2C2418",
  captionColor = "#666",
  arrowBg = "rgba(255,255,255,0.9)",
  arrowColor = "#333",
  dotActiveColor = "#333",
  dotInactiveColor = "#ccc",
}: CourseGalleryProps) {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [isTransitioning]);

  const next = useCallback(() => {
    goTo((current + 1) % courseImages.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + courseImages.length) % courseImages.length);
  }, [current, goTo]);

  useEffect(() => {
    autoplayRef.current = setInterval(next, 5000);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [next]);

  const resetAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(next, 5000);
  }, [next]);

  return (
    <div className="w-full">
      <div className="relative overflow-hidden rounded-xl">
        <div
          ref={trackRef}
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {courseImages.map((img, i) => (
            <div key={i} className="w-full flex-shrink-0 relative">
              <div className="relative w-full" style={{ paddingBottom: "33%" }}>
                <img
                  src={img.src}
                  alt={img.caption}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading={i === 0 ? "eager" : "lazy"}
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <p
                  className="absolute bottom-4 left-5 right-5 text-white text-sm tracking-wide"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}
                >
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => { prev(); resetAutoplay(); }}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 focus:outline-none"
          style={{
            background: `radial-gradient(circle at 35% 35%, #FFFFFF 0%, #F0F0F0 40%, #D8D8D8 80%, #C0C0C0 100%)`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3), inset 0 -2px 4px rgba(0,0,0,0.1), inset 0 2px 4px rgba(255,255,255,0.8)",
            backgroundImage: `radial-gradient(circle at 35% 35%, #FFFFFF 0%, #F0F0F0 40%, #D8D8D8 80%, #C0C0C0 100%), radial-gradient(circle at 30% 25%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 60% 40%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 45% 65%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 70% 20%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 25% 55%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 55% 80%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px)`,
          }}
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5" style={{ color: "#555", filter: "drop-shadow(0 1px 1px rgba(255,255,255,0.5))" }} />
        </button>
        <button
          onClick={() => { next(); resetAutoplay(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 focus:outline-none"
          style={{
            background: `radial-gradient(circle at 35% 35%, #FFFFFF 0%, #F0F0F0 40%, #D8D8D8 80%, #C0C0C0 100%)`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3), inset 0 -2px 4px rgba(0,0,0,0.1), inset 0 2px 4px rgba(255,255,255,0.8)",
            backgroundImage: `radial-gradient(circle at 35% 35%, #FFFFFF 0%, #F0F0F0 40%, #D8D8D8 80%, #C0C0C0 100%), radial-gradient(circle at 30% 25%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 60% 40%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 45% 65%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 70% 20%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 25% 55%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px), radial-gradient(circle at 55% 80%, transparent 1px, rgba(0,0,0,0.03) 1px, transparent 3px)`,
          }}
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5" style={{ color: "#555", filter: "drop-shadow(0 1px 1px rgba(255,255,255,0.5))" }} />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {courseImages.map((_, i) => (
          <button
            key={i}
            onClick={() => { goTo(i); resetAutoplay(); }}
            className="w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none"
            style={{
              backgroundColor: i === current ? dotActiveColor : dotInactiveColor,
              transform: i === current ? "scale(1.2)" : "scale(1)",
            }}
            aria-label={`Go to image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
