import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  X,
  AlertTriangle,
  ArrowRight,
  Lightbulb,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkline } from "./Sparkline";
import { IslandIcon } from "./IslandIcon";
import { statusLabel, type Island } from "@/data/islands";
import { Link } from "@tanstack/react-router";

const statusStyles: Record<Island["status"], { dot: string; text: string; soft: string; border: string }> = {
  saudavel: { dot: "bg-healthy", text: "text-healthy", soft: "bg-healthy-soft", border: "border-healthy/20" },
  atencao: { dot: "bg-warning", text: "text-warning", soft: "bg-warning-soft", border: "border-warning/20" },
  critico: { dot: "bg-critical", text: "text-critical", soft: "bg-critical-soft", border: "border-critical/20" },
};

const strokeByStatus: Record<Island["status"], string> = {
  saudavel: "var(--color-healthy)",
  atencao: "var(--color-warning)",
  critico: "var(--color-critical)",
};

const islandBgs: Record<string, string> = {
  captacao: "bg-amber-50 dark:bg-amber-950/20",
  redes: "bg-purple-50 dark:bg-purple-950/20",
  anuncios: "bg-violet-50 dark:bg-violet-950/20",
  pessoas: "bg-teal-50 dark:bg-teal-950/20",
  jornada: "bg-cyan-50 dark:bg-cyan-950/20",
  financeiro: "bg-emerald-50 dark:bg-emerald-950/20",
  mercado: "bg-indigo-50 dark:bg-indigo-950/20",
  qualidade: "bg-yellow-50 dark:bg-yellow-950/20",
  contratos: "bg-rose-50 dark:bg-rose-950/20",
};

interface DetailPanelProps {
  island: Island | null;
  onClose: () => void;
}

function ConformanceItem({
  warning,
  suggestion,
  index,
}: {
  warning: string;
  suggestion?: string;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-warning/20 bg-warning-soft/40 overflow-hidden"
    >
      {/* Warning row */}
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-start gap-2.5 p-3 text-left hover:bg-warning-soft/60 transition-colors"
      >
        <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
        <p className="flex-1 text-xs font-semibold text-foreground leading-relaxed">{warning}</p>
        {suggestion ? (
          expanded ? (
            <ChevronUp className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
          )
        ) : null}
      </button>

      {/* Suggestion expand */}
      <AnimatePresence initial={false}>
        {expanded && suggestion && (
          <motion.div
            key="suggestion"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="flex items-start gap-2.5 border-t border-warning/15 bg-healthy-soft/40 px-3 py-2.5">
              <Lightbulb className="h-4 w-4 text-healthy shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-healthy/80 mb-0.5">
                  Sugestão de correção
                </p>
                <p className="text-xs text-foreground/90 leading-relaxed">{suggestion}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function DetailPanel({ island, onClose }: DetailPanelProps) {
  if (!island) return null;

  const s = statusStyles[island.status];
  const iconBg = islandBgs[island.id] || "bg-secondary";
  const hasWarnings = island.warnings && island.warnings.length > 0;

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-background/40 backdrop-blur-sm"
      />

      {/* Slide-out Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-[var(--shadow-float)] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border/60 px-5 py-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className={cn("flex h-11 w-fit items-center justify-center rounded-xl p-2", iconBg)}>
                <IslandIcon id={island.id} className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  Ilha selecionada
                </p>
                <h3 className="font-display text-base font-bold leading-tight text-foreground">
                  {island.name}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes"
              className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 px-5 py-5 space-y-5">
          {/* KPI + Sparkline */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-display text-3xl font-bold leading-none text-foreground">
                {island.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{island.unit}</p>
            </div>
            <Sparkline
              data={island.spark}
              stroke={strokeByStatus[island.status]}
              className="h-10 w-28 shrink-0"
            />
          </div>

          {/* Status + Trend badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                s.soft, s.text,
              )}
            >
              <span className={cn("h-2 w-2 rounded-full animate-pulse", s.dot)} />
              {statusLabel[island.status]} · {island.health}%
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 text-xs font-semibold",
                island.trend >= 0 ? "text-healthy" : "text-critical",
              )}
            >
              {island.trend >= 0 ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {Math.abs(island.trend)}% vs mês anterior
            </span>
          </div>

          {/* Health bar */}
          <div>
            <div className="flex justify-between text-[10px] font-semibold text-muted-foreground mb-1.5">
              <span>Saúde geral</span>
              <span className={s.text}>{island.health}%</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${island.health}%` }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "h-full rounded-full",
                  island.health >= 90 ? "bg-healthy" : island.health >= 60 ? "bg-warning" : "bg-critical"
                )}
              />
            </div>
            <div className="flex justify-between text-[9px] text-muted-foreground/60 mt-1">
              <span>Alerta &lt;60%</span>
              <span>Atenção 60–89%</span>
              <span>Saudável ≥90%</span>
            </div>
          </div>

          {/* Insight */}
          <div className="rounded-xl bg-secondary/60 px-4 py-3 flex items-start gap-2.5">
            <span className="text-base shrink-0 mt-0.5">💡</span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-0.5">Insight</p>
              <p className="text-xs leading-relaxed text-foreground/90">{island.insight}</p>
            </div>
          </div>

          {/* Non-conformances with suggestions */}
          {hasWarnings && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert className="h-4 w-4 text-warning" />
                <p className="text-[10px] font-bold uppercase tracking-wider text-foreground">
                  Não conformidades ({island.warnings!.length})
                </p>
                <span className="ml-auto text-[10px] text-muted-foreground italic flex items-center gap-1">
                  <ChevronDown className="h-3 w-3" />
                  Toque para ver sugestão
                </span>
              </div>
              <div className="space-y-2">
                {island.warnings!.map((w, idx) => (
                  <ConformanceItem
                    key={idx}
                    index={idx}
                    warning={w}
                    suggestion={island.suggestions?.[idx]}
                  />
                ))}
              </div>
            </div>
          )}

          {!hasWarnings && (
            <div className="flex items-center gap-3 rounded-xl bg-healthy-soft/60 border border-healthy/20 px-4 py-3">
              <CheckCircle2 className="h-5 w-5 text-healthy shrink-0" />
              <p className="text-xs font-semibold text-healthy">
                Nenhuma não conformidade detectada — tudo em ordem! ✅
              </p>
            </div>
          )}

          {/* Metrics */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-2">
              Indicadores principais
            </p>
            <div className="divide-y divide-border rounded-xl border border-border overflow-hidden">
              {island.metrics.map((m) => (
                <div key={m.label} className="flex items-center justify-between px-4 py-3 bg-card hover:bg-secondary/30 transition-colors">
                  <span className="text-sm text-muted-foreground">{m.label}</span>
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{m.value}</span>
                    {m.trend !== undefined && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-0.5 text-xs font-semibold rounded-full px-1.5 py-0.5",
                          m.trend >= 0 ? "bg-healthy-soft text-healthy" : "bg-critical-soft text-critical",
                        )}
                      >
                        {m.trend >= 0 ? "+" : ""}{m.trend}%
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="sticky bottom-0 bg-card/95 backdrop-blur-sm border-t border-border/60 px-5 py-4">
          <Link
            to="/ilha/$id"
            params={{ id: island.id }}
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95 shadow-[var(--shadow-soft)]"
          >
            Ver Análise Completa
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
