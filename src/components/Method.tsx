import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Calendar, ClipboardCheck, MessageSquare, RefreshCw } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { Carousel } from "./Carousel";

const STEP_ICONS = {
  clipboard: ClipboardCheck,
  message: MessageSquare,
  calendar: Calendar,
  activity: Activity,
  refresh: RefreshCw,
};

export function Method() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="metodo" className="section-padding border-t border-white/[0.06] bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="mb-7 max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {siteConfig.method.eyebrow}
          </span>
          <h2 className="font-heading mt-2 text-3xl font-bold uppercase text-white sm:text-4xl">
            {siteConfig.method.title}
          </h2>
          <p className="mt-1.5 text-sm text-zinc-400 sm:text-base">{siteConfig.method.subtitle}</p>
        </motion.div>

        <Carousel
          ariaLabel="Etapas do método"
          itemClassName="w-[80%] sm:w-[46%] lg:w-[27%] shrink-0 snap-start"
        >
          {siteConfig.method.steps.map((item, idx) => {
            const Icon = STEP_ICONS[item.icon];
            const isActive = activeIndex === idx;

            return (
              <button
                key={item.step}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group flex h-full w-full flex-col rounded-2xl border p-5 text-left transition-all ${
                  isActive
                    ? "border-accent/55 bg-elevated shadow-accent-glow"
                    : "border-white/[0.08] bg-surface hover:border-white/20"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                      isActive ? "bg-accent text-white" : "bg-accent/10 text-accent"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isActive ? "text-accent-light" : "text-zinc-500"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3 className="font-heading mt-4 text-lg font-semibold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{item.summary}</p>
              </button>
            );
          })}
        </Carousel>
      </div>
    </section>
  );
}
