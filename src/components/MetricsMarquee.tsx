import { siteConfig } from "../config/siteConfig";

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="animate-marquee-slide flex shrink-0 items-center"
    >
      {siteConfig.marqueeItems.map((item, idx) => (
        <div key={`${item}-${idx}`} className="flex shrink-0 items-center">
          <span className="font-mono px-5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200 sm:px-7 sm:text-sm">
            {item}
          </span>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        </div>
      ))}
    </div>
  );
}

export function MetricsMarquee() {
  return (
    <div
      aria-label="Destaques e disponibilidade"
      className="marquee-wrapper relative z-20 flex w-full overflow-hidden border-y border-white/[0.08] bg-[#0B0B0E]/95 py-3.5 backdrop-blur-sm"
    >
      <MarqueeTrack />
      <MarqueeTrack hidden />
    </div>
  );
}
