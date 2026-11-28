import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, Quote, X } from "lucide-react";
import { ResultCase, ResultCategory, siteConfig } from "../config/siteConfig";
import { Carousel } from "./Carousel";

interface ResultsProps {
  onOpenModal: () => void;
}

export function Results({ onOpenModal }: ResultsProps) {
  const [selectedCategory, setSelectedCategory] = useState<ResultCategory>("Todos");
  const [lightboxItem, setLightboxItem] = useState<ResultCase | null>(null);

  const filteredCases =
    selectedCategory === "Todos"
      ? siteConfig.results.cases
      : siteConfig.results.cases.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxItem]);

  return (
    <section id="resultados" className="section-padding border-t border-white/[0.06] bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {siteConfig.results.eyebrow}
            </span>
            <h2 className="font-heading mt-2 text-3xl font-bold uppercase text-white sm:text-4xl">
              {siteConfig.results.title}
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400 sm:text-base">
              {siteConfig.results.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar resultados por objetivo"
            className="flex flex-wrap gap-2"
          >
            {siteConfig.results.categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                    active
                      ? "bg-accent text-white shadow-accent-glow"
                      : "border border-white/10 bg-obsidian text-zinc-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Results Carousel */}
        <Carousel
          ariaLabel="Casos de resultado"
          itemClassName="w-[82%] sm:w-[48%] lg:w-[32.2%] shrink-0 snap-start"
        >
          {filteredCases.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-obsidian text-left transition-all hover:border-accent/45"
            >
              <img
                src={item.image}
                alt={item.alt}
                width={720}
                height={960}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/45 to-transparent" />

              <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#08080A]/75 px-3 py-1 text-[11px] font-medium text-zinc-200 opacity-90 backdrop-blur-md">
                <Expand className="h-3 w-3 text-accent" />
                Ampliar
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-accent/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-accent-light">
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400">{item.timeframe}</span>
                </div>
                <h3 className="font-heading mt-2.5 text-2xl font-bold uppercase text-white">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-accent">{item.metric}</p>
                <p className="mt-1.5 line-clamp-2 text-xs text-zinc-300">{item.summary}</p>
              </div>
            </button>
          ))}
        </Carousel>

        {/* Testimonials Carousel */}
        <div className="mt-10">
          <h3 className="font-heading mb-4 text-lg font-semibold uppercase tracking-wider text-zinc-300">
            Depoimentos de Alunos
          </h3>
          <Carousel
            ariaLabel="Depoimentos de alunos"
            itemClassName="w-[84%] sm:w-[48%] lg:w-[32.2%] shrink-0 snap-start"
          >
            {siteConfig.results.testimonials.map((t) => (
              <article
                key={t.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-obsidian/90 p-5"
              >
                <div>
                  <Quote className="h-4 w-4 text-accent/80" />
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">“{t.quote}”</p>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3.5">
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.profile}</p>
                  </div>
                  <span className="font-mono text-[11px] text-accent-light">{t.resultTag}</span>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-surface md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Fechar visualização"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 transition-colors hover:border-accent hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[3/4] bg-obsidian">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <span className="w-fit rounded-md bg-accent/15 px-3 py-1 font-mono text-xs font-semibold text-accent-light">
                  {lightboxItem.category}
                </span>
                <h3 className="font-heading mt-4 text-3xl font-bold uppercase text-white">
                  {lightboxItem.title}
                </h3>
                <p className="mt-2 font-mono text-sm font-semibold text-accent">
                  {lightboxItem.metric}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-500">{lightboxItem.timeframe}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">{lightboxItem.summary}</p>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxItem(null);
                    onOpenModal();
                  }}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Quero um plano assim
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
