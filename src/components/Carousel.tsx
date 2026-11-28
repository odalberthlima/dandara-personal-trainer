import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  children: ReactNode[];
  ariaLabel: string;
  itemClassName?: string;
}

export function Carousel({
  children,
  ariaLabel,
  itemClassName = "w-[84%] sm:w-[48%] lg:w-[32%] shrink-0 snap-start",
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  const checkOverflow = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScroll(el.scrollWidth > el.clientWidth + 4);
  }, []);

  useEffect(() => {
    checkOverflow();
    const el = trackRef.current;
    if (!el) return;

    const observer = new ResizeObserver(checkOverflow);
    observer.observe(el);
    window.addEventListener("resize", checkOverflow);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkOverflow);
    };
  }, [checkOverflow, children.length]);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveDot(0);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const index = Math.min(children.length - 1, Math.round(ratio * (children.length - 1)));
    setActiveDot(index);
  };

  const scrollByDirection = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.78);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const targetChild = el.children[index] as HTMLElement | undefined;
    if (targetChild) {
      el.scrollTo({ left: targetChild.offsetLeft, behavior: "smooth" });
    }
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        role="region"
        aria-label={ariaLabel}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 scroll-smooth"
      >
        {children.map((child, idx) => (
          <div key={idx} className={itemClassName}>
            {child}
          </div>
        ))}
      </div>

      {/* Controls only appear when cards genuinely overflow horizontally */}
      {canScroll && children.length > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label={`Navegar ${ariaLabel}`}
          >
            {children.map((_, idx) => {
              const isActive = activeDot === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Ir para item ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "w-6 bg-accent" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByDirection(-1)}
              aria-label={`Anterior em ${ariaLabel}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-surface text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection(1)}
              aria-label={`Próximo em ${ariaLabel}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-surface text-zinc-300 transition-colors hover:border-accent/60 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
