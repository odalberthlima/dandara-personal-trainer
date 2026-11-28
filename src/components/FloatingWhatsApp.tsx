import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

interface FloatingWhatsAppProps {
  onOpenModal: () => void;
}

export function FloatingWhatsApp({ onOpenModal }: FloatingWhatsAppProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const nearBottom = scrollTop + winHeight >= docHeight - 200;
      setVisible(scrollTop > 420 && !nearBottom);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onOpenModal}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.22 }}
          aria-label="Abrir formulário de avaliação no WhatsApp"
          className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-[#111114]/95 px-4 py-3 text-xs font-semibold text-white shadow-accent-glow backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-accent"
        >
          <MessageCircle className="h-4 w-4 text-accent transition-colors group-hover:text-white" />
          <span className="hidden sm:inline">Montar Plano</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
