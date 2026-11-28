import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "../config/siteConfig";

export function About() {
  return (
    <section id="sobre" className="section-padding border-t border-white/[0.06] bg-obsidian">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="relative mx-auto w-full max-w-[260px] md:col-span-4 md:max-w-none"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                width={800}
                height={1000}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>

            <div className="absolute -bottom-3 right-3 rounded-xl border border-accent/30 bg-[#111114]/95 px-4 py-2.5 shadow-xl backdrop-blur-md">
              <p className="font-heading text-lg font-bold text-accent">
                {siteConfig.about.badgeYears}
              </p>
              <p className="text-[11px] text-zinc-300">{siteConfig.about.badgeLabel}</p>
            </div>
          </motion.div>

          {/* Concise Bio */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-8"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {siteConfig.about.eyebrow}
            </span>
            <h2 className="font-heading mt-2 text-3xl font-bold uppercase text-white sm:text-4xl">
              {siteConfig.about.titlePrefix}{" "}
              <span className="text-gradient-accent">{siteConfig.about.titleHighlight}</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {siteConfig.about.bio}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {siteConfig.about.qualifications.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-surface px-3.5 py-2 text-xs font-medium text-zinc-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
