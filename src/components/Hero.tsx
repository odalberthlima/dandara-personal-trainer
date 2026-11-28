import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { MetricsMarquee } from "./MetricsMarquee";

interface HeroProps {
  onOpenModal: () => void;
}

export function Hero({ onOpenModal }: HeroProps) {
  return (
    <section
      id="topo"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian"
    >
      {/* Unified Background Photo for Desktop & Mobile */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          width={1600}
          height={900}
          className="h-full w-full object-cover object-[74%_16%] opacity-85 sm:object-[78%_20%]"
        />
        {/* Mobile bottom-up dark scrim (keeps trainer face visible in upper frame) */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/80 to-[#08080A]/25 lg:hidden" />
        {/* Desktop directional left-to-right scrim */}
        <div className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#08080A] lg:via-[#08080A]/85 lg:to-[#08080A]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-[#08080A]/45" />
        <div className="bg-grid-architectural absolute inset-0 opacity-60" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pt-28 pb-5 sm:px-6 lg:justify-center lg:px-8 lg:pt-24 lg:pb-6">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#08080A]/70 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-200">
              {siteConfig.hero.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="font-heading text-4xl font-bold uppercase leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="block text-white">{siteConfig.hero.titleTop}</span>
            <span className="text-gradient-accent block">{siteConfig.hero.titleHighlight}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base"
          >
            {siteConfig.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onOpenModal}
              className="btn-accent-pulse inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
            >
              {siteConfig.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#08080A]/60 px-5 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-white"
            >
              <Sparkles className="h-4 w-4 text-accent" />
              {siteConfig.hero.secondaryCta}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Area: Explorar Scroll Cue + Rolling Marquee Divider */}
      <div className="relative z-10 w-full">
        <div className="mb-3 flex justify-center">
          <a
            href="#servicos"
            aria-label="Explorar planos e conteúdo"
            className="inline-flex flex-col items-center gap-1 text-zinc-400 transition-colors hover:text-white"
          >
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em]">
              Explorar
            </span>
            <ChevronDown className="h-4 w-4 animate-bounce text-accent" />
          </a>
        </div>
        <MetricsMarquee />
      </div>
    </section>
  );
}
