import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { PlanId, siteConfig } from "../config/siteConfig";
import {
  AssessmentFormData,
  buildAssessmentMessage,
  buildWhatsAppUrl,
  sanitizeInput,
} from "../utils/whatsapp";

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: PlanId;
  onPlanChange: (plan: PlanId) => void;
}

export function AssessmentModal({
  isOpen,
  onClose,
  selectedPlan,
  onPlanChange,
}: AssessmentModalProps) {
  const [name, setName] = useState("");
  const [objectives, setObjectives] = useState<string[]>(["Hipertrofia"]);
  const [level, setLevel] = useState<string>(siteConfig.form.levels[1]);
  const [frequency, setFrequency] = useState<string>(siteConfig.form.frequencies[2]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showPreviewModal) {
          setShowPreviewModal(false);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, showPreviewModal, onClose]);

  const formData: AssessmentFormData = {
    name,
    objectives,
    modality: selectedPlan,
    level,
    frequency,
    notes,
  };

  const previewMessage = buildAssessmentMessage(formData);
  const whatsappUrl = buildWhatsAppUrl(previewMessage);

  const toggleObjective = (obj: string) => {
    setError("");
    setObjectives((prev) =>
      prev.includes(obj) ? prev.filter((item) => item !== obj) : [...prev, obj],
    );
  };

  const handleCopyPreview = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently.
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = sanitizeInput(name, 80).trim();

    if (cleanName.length < 2) {
      setError("Informe seu nome para personalizar o atendimento.");
      return;
    }

    if (objectives.length === 0) {
      setError("Selecione pelo menos um objetivo.");
      return;
    }

    setError("");
    const targetUrl = buildWhatsAppUrl(buildAssessmentMessage({ ...formData, name: cleanName }));
    setSubmittedUrl(targetUrl);
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="assessment-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-surface p-5 shadow-2xl sm:p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
                  {siteConfig.form.eyebrow}
                </span>
                <h2
                  id="assessment-modal-title"
                  className="font-heading mt-1 text-2xl font-bold uppercase text-white"
                >
                  {siteConfig.form.title}
                </h2>
                <p className="mt-0.5 text-xs text-zinc-400">{siteConfig.form.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar formulário"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-obsidian text-zinc-300 transition-colors hover:border-accent hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Compact Form */}
            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
              {/* Name */}
              <div>
                <label
                  htmlFor="modal-lead-name"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300"
                >
                  Seu nome <span className="text-accent">*</span>
                </label>
                <input
                  id="modal-lead-name"
                  type="text"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Ex.: Mariana Oliveira"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-accent focus:outline-none"
                />
              </div>

              {/* Modality */}
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                  Modalidade
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {siteConfig.services.plans.map((plan) => {
                    const active = selectedPlan === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => onPlanChange(plan.id)}
                        aria-pressed={active}
                        className={`rounded-xl border px-2.5 py-2 text-center text-[11px] font-bold uppercase tracking-wide transition-all ${
                          active
                            ? "border-accent bg-accent/15 text-white"
                            : "border-white/10 bg-obsidian text-zinc-400 hover:border-white/25"
                        }`}
                      >
                        {plan.name.replace("Personal ", "").replace("Consultoria ", "Cons. ")}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Objectives */}
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                  Objetivo(s) <span className="text-accent">*</span>
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {siteConfig.form.objectives.map((objective) => {
                    const active = objectives.includes(objective);
                    return (
                      <button
                        key={objective}
                        type="button"
                        onClick={() => toggleObjective(objective)}
                        aria-pressed={active}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? "border-accent bg-accent/15 text-accent-light"
                            : "border-white/10 bg-obsidian text-zinc-400 hover:border-white/25"
                        }`}
                      >
                        {objective}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Level & Frequency */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                    Nível atual
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    {siteConfig.form.levels.map((item) => {
                      const active = level === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setLevel(item)}
                          aria-pressed={active}
                          className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-all ${
                            active
                              ? "border-accent bg-accent/15 text-white"
                              : "border-white/10 bg-obsidian text-zinc-400 hover:border-white/25"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                    Frequência
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    {siteConfig.form.frequencies.map((item) => {
                      const active = frequency === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setFrequency(item)}
                          aria-pressed={active}
                          className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-all ${
                            active
                              ? "border-accent bg-accent/15 text-white"
                              : "border-white/10 bg-obsidian text-zinc-400 hover:border-white/25"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="modal-lead-notes"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Dores ou rotina (opcional)
                  </label>
                  <span className="font-mono text-[10px] text-zinc-500">{notes.length}/300</span>
                </div>
                <textarea
                  id="modal-lead-notes"
                  rows={2}
                  maxLength={300}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex.: Desconforto no joelho direito, treino às 7h."
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-obsidian px-3.5 py-2 text-sm text-white placeholder-zinc-600 focus:border-accent focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-400">
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowPreviewModal(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-obsidian px-4 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-accent/50 hover:text-white"
                >
                  <Eye className="h-4 w-4 text-accent" />
                  Prévia da mensagem
                </button>
                <button
                  type="submit"
                  className="btn-accent-pulse inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-accent-hover sm:text-sm"
                >
                  <Send className="h-4 w-4" />
                  Enviar no WhatsApp
                </button>
              </div>

              {submittedUrl && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Resumo gerado!
                  </span>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white underline underline-offset-4 hover:text-accent-light"
                  >
                    Abrir WhatsApp agora
                  </a>
                </div>
              )}
            </form>

            {/* Nested Pop-up inside Modal: Message Preview */}
            <AnimatePresence>
              {showPreviewModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowPreviewModal(false)}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Prévia da mensagem do WhatsApp"
                  className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.18 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-md rounded-2xl border border-accent/35 bg-[#16161B] p-5 shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                          <MessageCircle className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-white">
                            Prévia da Mensagem
                          </p>
                          <p className="text-[11px] text-zinc-400">
                            Texto enviado para o WhatsApp
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyPreview}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-obsidian px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 hover:border-accent/50"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copiar
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="mt-3 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/[0.06] bg-obsidian p-3.5 font-sans text-xs leading-relaxed text-zinc-200">
                      {previewMessage}
                    </pre>

                    <div className="mt-4 flex items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => setShowPreviewModal(false)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-obsidian px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Voltar
                      </button>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-accent-hover"
                      >
                        <Send className="h-3.5 w-3.5" />
                        Abrir no WhatsApp
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
