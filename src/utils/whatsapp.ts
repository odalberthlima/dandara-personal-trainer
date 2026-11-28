import { PlanId, siteConfig } from "../config/siteConfig";

export interface AssessmentFormData {
  name: string;
  objectives: string[];
  modality: PlanId;
  level: string;
  frequency: string;
  notes: string;
}

const MODALITY_LABELS: Record<PlanId, string> = {
  presencial: "Personal Presencial",
  online: "Consultoria Online",
  trimestral: "Plano Trimestral",
};

/**
 * Strips potentially unsafe control characters and trims excess whitespace.
 */
export function sanitizeInput(value: string, maxLength = 300): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .slice(0, maxLength);
}

/**
 * Builds a clean, structured Portuguese briefing message for WhatsApp.
 */
export function buildAssessmentMessage(data: AssessmentFormData): string {
  const cleanName = sanitizeInput(data.name, 80).trim() || "[Seu Nome]";
  const cleanNotes = sanitizeInput(data.notes, 300).trim();
  const objectivesText =
    data.objectives.length > 0 ? data.objectives.join(", ") : "A definir na conversa";

  const lines = [
    `Olá ${siteConfig.brand.firstName}! Preenchi a pré-avaliação no seu site e gostaria de iniciar meu acompanhamento.`,
    "",
    `*Nome:* ${cleanName}`,
    `*Objetivo(s):* ${objectivesText}`,
    `*Modalidade:* ${MODALITY_LABELS[data.modality]}`,
    `*Nível atual:* ${data.level}`,
    `*Frequência semanal:* ${data.frequency}`,
  ];

  if (cleanNotes) {
    lines.push(`*Observações / Dores:* ${cleanNotes}`);
  }

  lines.push("", "Podemos conversar sobre os próximos passos?");

  return lines.join("\n");
}

/**
 * Generates a properly encoded WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message: string, phone = siteConfig.brand.whatsappNumber): string {
  const numericPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${numericPhone}?text=${encodeURIComponent(message)}`;
}
