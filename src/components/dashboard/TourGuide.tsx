import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, X, Bot, Sparkles } from "lucide-react";

interface TourStep {
  targetSelector: string | null;
  title: string;
  content: string;
  position: "bottom" | "top" | "left" | "right";
  isWelcome?: boolean;
}

const TOUR_STEPS: TourStep[] = [
  {
    targetSelector: null,
    title: "Bem-vindo ao Cérebro do CRM! 🧠",
    content: "Olá, Johan! Sou o Albert, a inteligência artificial da sua imobiliária. Estou aqui para te guiar pelos painéis e mostrar como monitorar a saúde da sua operação em tempo real. Vamos começar?",
    position: "bottom",
    isWelcome: true,
  },
  {
    targetSelector: "#filter-bar-container",
    title: "🎯 Filtros de Operação",
    content: "Aqui você filtra a data, unidade ou equipe. Veja o dashboard inteiro se adaptar dinamicamente!",
    position: "bottom",
  },
  {
    targetSelector: "#islands-grid-container",
    title: "🏝️ Ilhas Operacionais",
    content: "Os cards representam cada setor da imobiliária. A cor e a porcentagem indicam a saúde atual. Clique em qualquer ilha para ver os detalhes.",
    position: "bottom",
  },
  {
    targetSelector: "#islands-grid-container",
    title: "📊 Métricas Rápidas",
    content: "Clique em qualquer ilha para abrir o Drawer de detalhes na direita. Clique nela novamente para fechar. Experimente agora!",
    position: "right",
  },
  {
    targetSelector: "#albert-search-button",
    title: "🤖 Pergunte ao Albert",
    content: "Nossa I.A. responde por texto ou por voz (clicando no microfone). Você também pode abrir usando Cmd+K.",
    position: "bottom",
  },
  {
    targetSelector: "#notifications-bell-button",
    title: "🔔 Alertas Ativos",
    content: "Fique de olho nas notificações geradas por Albert para saber quais pendências resolver hoje.",
    position: "bottom",
  },
  {
    targetSelector: "#user-profile-button",
    title: "👤 Menu do Usuário",
    content: "Aqui você altera para o Modo Escuro e pode reiniciar este Tour de Integração sempre que quiser.",
    position: "bottom",
  },
];

interface TourGuideProps {
  onRestart?: () => void;
  isActive: boolean;
  onClose: () => void;
}

export function TourGuide({ isActive, onClose }: TourGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [highlightStyle, setHighlightStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    if (!isActive) return;

    const step = TOUR_STEPS[currentStep];
    if (!step || !step.targetSelector) {
      // Welcome step or no selector: hide spotlight
      setHighlightStyle({ display: "none" });
      return;
    }

    const updateHighlight = () => {
      const element = document.querySelector(step.targetSelector as string);
      if (element) {
        const rect = element.getBoundingClientRect();
        setHighlightStyle({
          top: `${rect.top + window.scrollY - 8}px`,
          left: `${rect.left + window.scrollX - 8}px`,
          width: `${rect.width + 16}px`,
          height: `${rect.height + 16}px`,
          position: "absolute",
          borderRadius: "16px",
          boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.65)",
          zIndex: 40,
          transition: "all 0.3s ease",
          pointerEvents: "none",
        });

        // Scroll target into view
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        setHighlightStyle({ display: "none" });
      }
    };

    // Delay slightly to allow layout changes
    const timer = setTimeout(updateHighlight, 300);
    window.addEventListener("resize", updateHighlight);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateHighlight);
    };
  }, [currentStep, isActive]);

  if (!isActive) return null;

  const step = TOUR_STEPS[currentStep];

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Completed last step, show congrats
      setCurrentStep(TOUR_STEPS.length);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto pointer-events-auto">
      {/* Dark spotlight backdrop — not shown on welcome step */}
      {currentStep > 0 && currentStep < TOUR_STEPS.length && (
        <div style={highlightStyle} />
      )}
      {/* Welcome step: soft gradient overlay */}
      {currentStep === 0 && (
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/10" />
      )}

      {/* Tour Dialog */}
      <div className="relative z-50 flex min-h-screen items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {currentStep < TOUR_STEPS.length ? (
            step.isWelcome ? (
              // ── Welcome / Greeting screen ──────────────────────────────
              <motion.div
                key="welcome"
                initial={{ opacity: 0, scale: 0.93, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.93, y: -12 }}
                transition={{ type: "spring", stiffness: 280, damping: 26 }}
                className="relative w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-[var(--shadow-float)]"
              >
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Albert hero icon */}
                <div className="flex justify-center mb-5">
                  <div className="relative">
                    <div className="absolute -inset-3 rounded-full bg-primary/10 animate-ping opacity-50" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground shadow-[0_8px_32px_-8px_rgba(86,130,255,0.5)]">
                      <Bot className="h-10 w-10" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-healthy border-2 border-card">
                      <Sparkles className="h-3 w-3 text-white" />
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.content}
                </p>

                {/* Progress dots */}
                <div className="mt-6 flex justify-center gap-1.5">
                  {TOUR_STEPS.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === currentStep ? "w-5 bg-primary" : "w-1.5 bg-border"
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={handleNext}
                    className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-[1.02] active:scale-95"
                  >
                    Começar o Tour →
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full rounded-xl py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    Já conheço o sistema, pular
                  </button>
                </div>
              </motion.div>
            ) : (
              // ── Regular step card ──────────────────────────────────────
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-float)]"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    Passo {currentStep} de {TOUR_STEPS.length - 1}
                  </span>
                  <button
                    onClick={onClose}
                    className="rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Progress bar */}
                <div className="mt-2 flex gap-1">
                  {TOUR_STEPS.slice(1).map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i < currentStep ? "bg-primary" : "bg-border"
                      }`}
                    />
                  ))}
                </div>

                <h4 className="mt-3 font-display text-base font-bold text-foreground">
                  {step.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {step.content}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <button
                    onClick={handlePrev}
                    disabled={currentStep === 0}
                    className="text-xs font-semibold text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none"
                  >
                    Voltar
                  </button>

                  <div className="flex gap-1.5">
                    <button
                      onClick={onClose}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground"
                    >
                      Pular Tour
                    </button>
                    <button
                      onClick={handleNext}
                      className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/95 transition-transform active:scale-95"
                    >
                      Próximo
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          ) : (
            // ── Congratulations screen ─────────────────────────────────
            <motion.div
              key="congrats"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-[var(--shadow-float)]"
            >
              <div className="flex justify-center">
                <div className="rounded-full bg-healthy-soft p-3 text-healthy">
                  <CheckCircle2 className="h-10 w-10 animate-bounce" />
                </div>
              </div>
              <h4 className="mt-4 font-display text-lg font-bold text-foreground">
                Parabéns, Johan! 🎉
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Você concluiu o tour do Cérebro do CRM. Agora você sabe como monitorar a saúde da sua imobiliária e resolver alertas com a ajuda de Albert.
              </p>
              <button
                onClick={onClose}
                className="mt-5 w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95"
              >
                Começar a usar
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
