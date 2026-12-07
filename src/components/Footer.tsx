import { Instagram, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "../config/siteConfig";

interface FooterProps {
  onOpenModal: () => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/logo-dandara-emblem.webp"
              alt="Logo Dandara Martins"
              width={52}
              height={52}
              loading="lazy"
              className="h-[52px] w-[52px] shrink-0 rounded-full border border-accent/40 object-cover shadow-accent-glow"
            />
            <div>
              <a href="#topo" className="font-heading text-2xl font-bold tracking-wider text-white">
                {siteConfig.brand.logoText}
                <span className="text-accent">.</span>
              </a>
              <p className="mt-1.5 text-sm text-zinc-400">{siteConfig.brand.tagline}</p>
              <p className="mt-1 font-mono text-xs text-zinc-500">
                {siteConfig.brand.cref} • {siteConfig.brand.city}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-obsidian text-zinc-300 transition-colors hover:border-accent hover:text-accent"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteConfig.brand.email}`}
              aria-label="E-mail"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-obsidian text-zinc-300 transition-colors hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-2 text-xs font-semibold text-accent-light transition-colors hover:bg-accent hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Montar Plano no WhatsApp
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-5 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.brand.fullName} Personal Trainer. Todos os
            direitos reservados.
          </p>
          <p>
            Portfólio modelo por{" "}
            <span className="text-zinc-300">{siteConfig.brand.portfolioCredit}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
