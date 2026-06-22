import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Send, X, Bot, Volume2, VolumeX } from "lucide-react";

interface Message {
  sender: "user" | "albert";
  text: string;
  timestamp: Date;
}

interface AlbertModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AlbertModal({ isOpen, onClose }: AlbertModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "albert",
      text: "Olá, Johan! Sou o Albert, a I.A. de gestão da sua operação. Como posso te ajudar hoje? (Você pode digitar ou clicar no microfone para falar comigo).",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isAudioMode, setIsAudioMode] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const waveAnimationRef = useRef<number | null>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAudioMode]);

  // Audio wave animation
  useEffect(() => {
    if (!isAudioMode) {
      if (waveAnimationRef.current) {
        cancelAnimationFrame(waveAnimationRef.current);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(86, 163, 255, 0.8)";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";

      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const y =
          canvas.height / 2 +
          Math.sin(x * 0.05 + phase) * 15 * Math.sin(x * 0.01) * (isSpeaking ? 1.5 : 0.2);
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      phase += isSpeaking ? 0.15 : 0.03;
      waveAnimationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (waveAnimationRef.current) {
        cancelAnimationFrame(waveAnimationRef.current);
      }
    };
  }, [isAudioMode, isSpeaking]);

  // Handle TTS (Text to Speech)
  const speakText = (text: string) => {
    if (!soundEnabled) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  // Pre-programmed Q&A logic
  const getAlbertResponse = (input: string): string => {
    const cleanInput = input.toLowerCase();
    if (cleanInput.includes("saude") || cleanInput.includes("saúde") || cleanInput.includes("como está") || cleanInput.includes("como esta")) {
      return "Nossa operação está saudável hoje com 87% de eficiência. O ponto forte é a Captação (89%) e o Financeiro (92%). No entanto, precisamos focar na Jornada do Cliente, que está com apenas 74% de saúde devido a leads pendentes há mais de 6 horas.";
    }
    if (cleanInput.includes("alerta") || cleanInput.includes("problema") || cleanInput.includes("atencao") || cleanInput.includes("atenção")) {
      return "Temos 3 alertas importantes hoje: 1) 12 imóveis sem fotos profissionais na captação; 2) 8 leads sem próximo passo na jornada há 6h; 3) Ritmo de crescimento de redes sociais desacelerou 8% este mês.";
    }
    if (cleanInput.includes("financeiro") || cleanInput.includes("receita") || cleanInput.includes("dinheiro") || cleanInput.includes("comissao") || cleanInput.includes("comissão")) {
      return "O Financeiro vai muito bem! A receita projetada é de R$ 4,8M (alta de 23% vs mês anterior), com ticket médio de R$ 1,48M. Contudo, há 2 faturas de comissão em atraso há mais de 15 dias.";
    }
    if (cleanInput.includes("jornada") || cleanInput.includes("atendimento") || cleanInput.includes("lead")) {
      return "A Jornada do Cliente está em atenção (74%). Temos 287 leads em atendimento. O gargalo principal é o tempo médio de primeira resposta que subiu para 6 horas, com 8 leads aguardando há mais de 6h.";
    }
    if (cleanInput.includes("equipe") || cleanInput.includes("pessoas") || cleanInput.includes("corretor")) {
      return "Temos 23 corretores ativos. A produtividade está excelente com 4,2 deals por corretor e índice de satisfação interna de 8,9. Contudo, temos 2 novos corretores integrando a equipe sem um mentor definido.";
    }
    return "Johan, analisei os dados da nossa imobiliária e a equipe está com boa performance no geral. Para diagnósticos mais precisos, você pode acessar a página de Diagnóstico Completo ou selecionar alguma Ilha específica no painel principal.";
  };

  const handleSendText = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      sender: "user",
      text: textToSend,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");

    setIsSpeaking(true);
    setTimeout(() => {
      const reply = getAlbertResponse(textToSend);
      setMessages((prev) => [
        ...prev,
        {
          sender: "albert",
          text: reply,
          timestamp: new Date(),
        },
      ]);
      speakText(reply);
    }, 800);
  };

  const handleVoiceButtonClick = () => {
    if (isAudioMode) {
      setIsAudioMode(false);
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      setIsAudioMode(true);
      speakText("Modo de voz ativado. Como posso ajudar você, Johan?");
      
      // Simulate listening and answering after a few seconds
      setTimeout(() => {
        if (isAudioMode) {
          // Mock voice prompt
          const mockUserAudioQuestion = "Como está a saúde da imobiliária?";
          setMessages((prev) => [
            ...prev,
            { sender: "user", text: `🎙️ "${mockUserAudioQuestion}"`, timestamp: new Date() },
          ]);
          
          setTimeout(() => {
            const reply = getAlbertResponse(mockUserAudioQuestion);
            setMessages((prev) => [
              ...prev,
              { sender: "albert", text: reply, timestamp: new Date() },
            ]);
            speakText(reply);
          }, 1000);
        }
      }, 4000);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 p-4 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          className="relative flex h-[580px] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-float)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border/80 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display font-bold text-foreground">Conversar com Albert</h3>
                <p className="text-xs text-muted-foreground">Assistente de Gestão Inteligente</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                title={soundEnabled ? "Mutar resposta por voz" : "Ativar resposta por voz"}
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex w-full ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-none"
                      : "bg-secondary text-foreground rounded-tl-none border border-border/50"
                  }`}
                >
                  <p>{m.text}</p>
                  <span
                    className={`block mt-1 text-[9px] text-right ${
                      m.sender === "user" ? "text-primary-foreground/75" : "text-muted-foreground"
                    }`}
                  >
                    {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Audio Visualizer (Conditional overlay in voice mode) */}
          {isAudioMode && (
            <div className="absolute inset-x-0 bottom-24 top-16 z-10 flex flex-col items-center justify-center bg-card/95 backdrop-blur-sm">
              <div className="relative mb-6">
                <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground">
                  <Bot className="h-10 w-10 animate-bounce" />
                </span>
              </div>
              <p className="font-display font-semibold text-foreground">
                {isSpeaking ? "Albert falando..." : "Albert ouvindo você..."}
              </p>
              <p className="text-xs text-muted-foreground px-8 text-center mt-2">
                "Como está o financeiro?" ou "Me dê um resumo dos alertas de hoje."
              </p>
              <canvas
                ref={canvasRef}
                width={300}
                height={80}
                className="mt-6 w-[300px] h-[80px]"
              />
            </div>
          )}

          {/* Controls Footer */}
          <div className="border-t border-border/80 bg-background/50 px-6 py-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendText(inputText);
              }}
              className="flex items-center gap-3"
            >
              <button
                type="button"
                onClick={handleVoiceButtonClick}
                className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                  isAudioMode
                    ? "bg-critical border-critical text-primary-foreground hover:bg-critical/90"
                    : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-primary"
                }`}
                title={isAudioMode ? "Desativar Modo de Voz" : "Conversar por Voz"}
              >
                {isAudioMode ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </button>
              <input
                type="text"
                placeholder={isAudioMode ? "Modo de voz ativo..." : "Pergunte algo sobre a operação..."}
                disabled={isAudioMode}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-primary/50"
              />
              <button
                type="submit"
                disabled={isAudioMode || !inputText.trim()}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
