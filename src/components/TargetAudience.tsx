import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import { Compass, ShieldCheck, Target, TrendingUp } from "lucide-react";
import { AudienceCard, siteConfig } from "../config/siteConfig";

const ICON_MAP = {
  target: Target,
  shield: ShieldCheck,
  trending: TrendingUp,
  compass: Compass,
};

function SpotlightAudienceCard({ card }: { card: AudienceCard }) {
  const Icon = ICON_MAP[card.icon];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="spotlight-card group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-obsidian/90 p-5 transition-all hover:border-accent/40"
    >
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            {card.tag}
          </span>
        </div>

        <h3 className="font-heading mt-4 text-lg font-semibold uppercase tracking-wide text-white">
          {card.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{card.description}</p>
      </div>
    </div>
  );
}

export function TargetAudience() {
  return (
    <section id="para-quem" className="section-padding border-t border-white/[0.06] bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="mb-8 max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {siteConfig.targetAudience.eyebrow}
          </span>
          <h2 className="font-heading mt-2 text-3xl font-bold uppercase text-white sm:text-4xl">
            {siteConfig.targetAudience.title}
          </h2>
          <p className="mt-1.5 text-sm text-zinc-400 sm:text-base">
            {siteConfig.targetAudience.subtitle}
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.targetAudience.cards.map((card) => (
            <SpotlightAudienceCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
