import { motion } from "framer-motion";
import { ArrowRight, Check, Dumbbell, Globe, Layers } from "lucide-react";
import { PlanId, siteConfig } from "../config/siteConfig";

const PLAN_ICONS = {
  dumbbell: Dumbbell,
  globe: Globe,
  layers: Layers,
};

interface ServicesProps {
  selectedPlan: PlanId;
  onSelectPlan: (planId: PlanId) => void;
}

export function Services({ selectedPlan, onSelectPlan }: ServicesProps) {
  return (
    <section id="servicos" className="section-padding bg-obsidian">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.4 }}
          className="mb-8 max-w-xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {siteConfig.services.eyebrow}
          </span>
          <h2 className="font-heading mt-2 text-3xl font-bold uppercase text-white sm:text-4xl">
            {siteConfig.services.title}
          </h2>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">{siteConfig.services.subtitle}</p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {siteConfig.services.plans.map((plan) => {
            const Icon = PLAN_ICONS[plan.icon];
            const isSelected = selectedPlan === plan.id;

            const badgeClass =
              plan.badgeTone === "urgent"
                ? "bg-red-500/15 text-red-400 border-red-500/25"
                : plan.badgeTone === "accent"
                  ? "bg-accent text-white border-accent"
                  : "bg-white/[0.06] text-zinc-300 border-white/10";

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                  plan.highlighted
                    ? "border-accent/60 bg-elevated shadow-accent-glow"
                    : "border-white/[0.08] bg-surface hover:border-white/20"
                } ${isSelected ? "ring-1 ring-accent/50" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${badgeClass}`}
                    >
                      {plan.badge}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        plan.highlighted ? "bg-accent text-white" : "bg-accent/10 text-accent"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-heading mt-4 text-2xl font-bold uppercase text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-400">{plan.subtitle}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-zinc-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all sm:text-sm ${
                      plan.highlighted
                        ? "bg-accent text-white shadow-accent-glow hover:bg-accent-hover"
                        : "border border-white/15 bg-white/[0.04] text-white hover:border-accent/60 hover:bg-accent"
                    }`}
                  >
                    {plan.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
