import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { About } from "./components/About";
import { AssessmentModal } from "./components/AssessmentModal";
import { Faq } from "./components/Faq";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Method } from "./components/Method";
import { Navbar } from "./components/Navbar";
import { Results } from "./components/Results";
import { Services } from "./components/Services";
import { TargetAudience } from "./components/TargetAudience";
import { PlanId } from "./config/siteConfig";

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("online");
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleSelectPlan = (planId: PlanId) => {
    setSelectedPlan(planId);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-[#FAFAFA]">
        <Navbar onOpenModal={handleOpenModal} />
        <main>
          <Hero onOpenModal={handleOpenModal} />
          <Services selectedPlan={selectedPlan} onSelectPlan={handleSelectPlan} />
          <Results onOpenModal={handleOpenModal} />
          <Method />
          <TargetAudience />
          <About />
          <Faq />
        </main>
        <Footer onOpenModal={handleOpenModal} />
        <FloatingWhatsApp onOpenModal={handleOpenModal} />
        <AssessmentModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          selectedPlan={selectedPlan}
          onPlanChange={setSelectedPlan}
        />
      </div>
    </MotionConfig>
  );
}
