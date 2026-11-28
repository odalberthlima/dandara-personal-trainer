export type PlanId = "presencial" | "online" | "trimestral";

export interface NavItem {
  label: string;
  href: string;
}

export interface AudienceCard {
  id: string;
  icon: "target" | "shield" | "trending" | "compass";
  title: string;
  description: string;
  tag: string;
}

export interface MethodStep {
  step: string;
  icon: "clipboard" | "message" | "calendar" | "activity" | "refresh";
  title: string;
  summary: string;
}

export type ResultCategory = "Todos" | "Hipertrofia" | "Emagrecimento" | "Postura & Dor";

export interface ResultCase {
  id: string;
  category: Exclude<ResultCategory, "Todos">;
  title: string;
  timeframe: string;
  summary: string;
  image: string;
  alt: string;
  metric: string;
}

export interface Testimonial {
  id: string;
  name: string;
  profile: string;
  quote: string;
  resultTag: string;
}

export interface PlanOption {
  id: PlanId;
  badge: string;
  badgeTone: "urgent" | "accent" | "neutral";
  name: string;
  subtitle: string;
  icon: "dumbbell" | "globe" | "layers";
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    firstName: "Henrique",
    fullName: "Henrique Costa",
    logoText: "HENRIQUE",
    tagline: "Personal Trainer • Treinamento Científico & Biomecânica",
    cref: "CREF 045812-G/SP",
    city: "São Paulo & Consultoria Global",
    email: "contato@henriquecostapersonal.com.br",
    instagramUrl: "https://instagram.com",
    whatsappNumber: "5511999999999",
    defaultWhatsAppGreeting:
      "Olá Henrique! Vi seu portfólio e gostaria de saber mais sobre como iniciar os treinos.",
    portfolioCredit: "Lumen — Soluções Digitais",
  },

  nav: [
    { label: "Planos", href: "#servicos" },
    { label: "Resultados", href: "#resultados" },
    { label: "Método", href: "#metodo" },
    { label: "Diagnóstico", href: "#para-quem" },
    { label: "Sobre", href: "#sobre" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavItem[],

  hero: {
    badge: "Vagas Limitadas • CREF 045812-G/SP",
    titleTop: "MÉTODO. CONSTÂNCIA.",
    titleHighlight: "RESULTADO REAL.",
    subtitle:
      "Treino individualizado com avaliação postural e acompanhamento direto — presencial ou online.",
    primaryCta: "Montar Meu Plano",
    secondaryCta: "Ver Planos",
    image: "/images/hero-trainer.webp",
    imageAlt: "Henrique Costa Personal Trainer em estúdio de treinamento de força",
  },

  marqueeItems: [
    "+2.400 Alunos",
    "+10 Anos de Prática",
    "Agenda 95% Ocupada",
    "3 Vagas Presenciais",
    "Consultoria Brasil & Exterior",
    "CREF 045812-G/SP",
  ],

  services: {
    eyebrow: "Modalidades",
    title: "Escolha Seu Formato de Treino",
    subtitle: "Toque em um plano para abrir o formulário rápido direto para o WhatsApp.",
    plans: [
      {
        id: "presencial",
        badge: "3 Vagas Restantes",
        badgeTone: "urgent",
        name: "Personal Presencial",
        subtitle: "Acompanhamento lado a lado com correção em tempo real.",
        icon: "dumbbell",
        features: [
          "Avaliação postural presencial",
          "Controle técnico de carga e postura",
          "Horários reservados na agenda",
        ],
        ctaLabel: "Selecionar Presencial",
      },
      {
        id: "online",
        badge: "Mais Procurado",
        badgeTone: "accent",
        name: "Consultoria Online",
        subtitle: "Treine onde estiver com planilha e feedback por vídeo.",
        icon: "globe",
        highlighted: true,
        features: [
          "Planilha individual no aplicativo",
          "Análise de vídeos de execução",
          "Suporte direto no WhatsApp",
        ],
        ctaLabel: "Selecionar Online",
      },
      {
        id: "trimestral",
        badge: "Melhor Custo-Benefício",
        badgeTone: "neutral",
        name: "Plano Trimestral",
        subtitle: "Ciclo de 90 dias para consolidação estética e força.",
        icon: "layers",
        features: [
          "Economia de até 20% no plano",
          "Periodização em 3 blocos",
          "Reavaliação a cada 30 dias",
        ],
        ctaLabel: "Selecionar Trimestral",
      },
    ] satisfies PlanOption[],
  },

  results: {
    eyebrow: "Provas Reais",
    title: "Resultados & Depoimentos",
    subtitle: "Evolução segura com técnica, consistência e ajustes semanais.",
    categories: ["Todos", "Hipertrofia", "Emagrecimento", "Postura & Dor"] satisfies ResultCategory[],
    cases: [
      {
        id: "hipertrofia-1",
        category: "Hipertrofia",
        title: "Ganho de Massa",
        timeframe: "16 semanas • Online",
        metric: "+5,2 kg massa magra",
        summary: "Progressão estruturada de carga com foco em amplitude nos exercícios base.",
        image: "/images/result-hypertrophy.webp",
        alt: "Treinamento de hipertrofia com execução técnica controlada",
      },
      {
        id: "emagrecimento-1",
        category: "Emagrecimento",
        title: "Definição Corporal",
        timeframe: "12 semanas • Trimestral",
        metric: "-8,4% gordura corporal",
        summary: "Treino metabólico enxuto preservando força sem restrições extremas.",
        image: "/images/result-emagrecimento.webp",
        alt: "Treino de condicionamento físico e emagrecimento sustentável",
      },
      {
        id: "postura-1",
        category: "Postura & Dor",
        title: "Treino Sem Dor",
        timeframe: "10 semanas • Presencial",
        metric: "Zero dor lombar",
        summary: "Fortalecimento de core e mobilidade para retornar às cargas com segurança.",
        image: "/images/result-postura.webp",
        alt: "Correção postural e orientação biomecânica durante o exercício",
      },
    ] satisfies ResultCase[],
    testimonials: [
      {
        id: "t1",
        name: "Rafael Mendes",
        profile: "Empresário, 34 anos",
        resultTag: "Consultoria Online",
        quote:
          "Com os ajustes por vídeo do Henrique, eliminei a dor no ombro e voltei a progredir carga com confiança.",
      },
      {
        id: "t2",
        name: "Camila Duarte",
        profile: "Médica, 29 anos",
        resultTag: "Plano Trimestral",
        quote:
          "Treinos de 45 minutos adaptados à minha rotina de plantões mudaram minha constância.",
      },
      {
        id: "t3",
        name: "Bruno Albuquerque",
        profile: "Arquiteto, 38 anos",
        resultTag: "Personal Presencial",
        quote:
          "Em 3 meses reduzi medidas da cintura e acabei com o desconforto lombar que sentia ao trabalhar.",
      },
    ] satisfies Testimonial[],
  },

  method: {
    eyebrow: "O Processo",
    title: "Como Funciona o Método",
    subtitle: "Cinco passos objetivos para sair do improviso.",
    steps: [
      {
        step: "01",
        icon: "clipboard",
        title: "Avaliação Postural",
        summary: "Mapeamento rápido de mobilidade, postura e histórico articular.",
      },
      {
        step: "02",
        icon: "message",
        title: "Diagnóstico Inicial",
        summary: "Alinhamento de objetivos, rotina semanal e horários reais.",
      },
      {
        step: "03",
        icon: "calendar",
        title: "Periodização Sob Medida",
        summary: "Planilha individual com séries, descanso e progressão clara.",
      },
      {
        step: "04",
        icon: "activity",
        title: "Suporte & Execução",
        summary: "Canal no WhatsApp e análise de vídeos para corrigir sua técnica.",
      },
      {
        step: "05",
        icon: "refresh",
        title: "Ajustes Semanais",
        summary: "Atualização contínua de cargas conforme sua evolução.",
      },
    ] satisfies MethodStep[],
  },

  targetAudience: {
    eyebrow: "Diagnóstico",
    title: "Para Quem é Este Treino?",
    subtitle: "Indicado para quem busca resultado mensurável sem machucar as articulações.",
    cards: [
      {
        id: "emagrecimento",
        icon: "target",
        tag: "Composição",
        title: "Emagrecer com Saúde",
        description: "Perda de gordura preservando massa magra e sem efeito sanfona.",
      },
      {
        id: "sem-dores",
        icon: "shield",
        tag: "Postura",
        title: "Sente Dores ao Treinar",
        description: "Adaptação de movimentos para joelho, lombar e ombros.",
      },
      {
        id: "hipertrofia",
        icon: "trending",
        tag: "Força",
        title: "Ganho de Massa Real",
        description: "Progressão planejada para sair do platô com execução limpa.",
      },
      {
        id: "acompanhamento",
        icon: "compass",
        tag: "Direção",
        title: "Busca Acompanhamento",
        description: "Feedback constante por vídeo e ajustes diretos no WhatsApp.",
      },
    ] satisfies AudienceCard[],
  },

  about: {
    eyebrow: "Sobre o Profissional",
    titlePrefix: "Prazer, sou o",
    titleHighlight: "Henrique Costa",
    badgeYears: "+10 ANOS",
    badgeLabel: "Prática clínica e esportiva",
    image: "/images/about-trainer.webp",
    imageAlt: "Retrato editorial de Henrique Costa, Personal Trainer",
    bio: "Sou Bacharel em Educação Física, especialista em Biomecânica e Treinamento de Força. Há mais de 10 anos ajudo alunos a conquistarem definição, hipertrofia e autonomia sem dor, unindo avaliação postural e periodização direta para cada rotina.",
    qualifications: ["Educação Física", "Biomecânica & Postura", "CREF 045812-G/SP"],
  },

  form: {
    eyebrow: "Atendimento Direto",
    title: "Monte Seu Plano",
    subtitle: "Preencha em 30 segundos e envie seu resumo pronto para o WhatsApp.",
    objectives: [
      "Emagrecimento",
      "Hipertrofia",
      "Alívio de Dores / Postura",
      "Condicionamento",
      "Performance",
    ],
    levels: ["Iniciante", "Intermediário", "Avançado", "Retomando agora"],
    frequencies: ["2x/semana", "3x/semana", "4x/semana", "5x+/semana"],
  },

  faq: {
    eyebrow: "Dúvidas Frequentes",
    title: "Perguntas Comuns",
    subtitle: "Respostas diretas antes de iniciarmos sua conversa.",
    items: [
      {
        id: "faq-1",
        question: "A Consultoria Online funciona para iniciantes?",
        answer:
          "Sim. Cada exercício possui vídeo demonstrativo e você envia gravações pelo WhatsApp para correção de postura e técnica.",
      },
      {
        id: "faq-2",
        question: "Tenho dor no joelho ou lombar. Posso treinar?",
        answer:
          "Sim. Na avaliação mapeamos seus desconfortos para adaptar amplitudes e fortalecer a musculatura estabilizadora com segurança.",
      },
      {
        id: "faq-3",
        question: "Preciso treinar todos os dias para ter resultado?",
        answer:
          "Não. Com 3 a 4 treinos bem estruturados por semana já é possível conquistar força, definição e consistência.",
      },
      {
        id: "faq-4",
        question: "O acompanhamento inclui dieta?",
        answer:
          "Prescrição alimentar é feita por nutricionista. Alinhamos o treino à sua rotina e, se precisar, indico parceiros.",
      },
      {
        id: "faq-5",
        question: "Como funciona após enviar o formulário?",
        answer:
          "Recebo seu resumo no WhatsApp, tiro dúvidas sobre sua rotina e apresento os detalhes do formato escolhido.",
      },
    ] satisfies FaqItem[],
  },
};
