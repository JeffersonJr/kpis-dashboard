import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, X, AlertCircle, ArrowRight, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkline } from "./Sparkline";
import { IslandIcon } from "./IslandIcon";
import { statusLabel, type Island } from "@/data/islands";
import { Link } from "@tanstack/react-router";

const statusStyles: Record<Island["status"], { dot: string; text: string; soft: string }> = {
  saudavel: { dot: "bg-healthy", text: "text-healthy", soft: "bg-healthy-soft" },
  atencao: { dot: "bg-warning", text: "text-warning", soft: "bg-warning-soft" },
  critico: { dot: "bg-critical", text: "text-critical", soft: "bg-critical-soft" },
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

export function DetailPanel({ island, onClose }: DetailPanelProps) {
  if (!island) return null;

  const s = statusStyles[island.status];
  const iconBg = islandBgs[island.id] || "bg-secondary";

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
        className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-card p-6 shadow-[var(--shadow-float)] overflow-y-auto"
      >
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

        <div className="mt-6 flex items-end justify-between gap-4">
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

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
              s.soft,
              s.text,
            )}
          >
            <span className={cn("h-2 w-2 rounded-full", s.dot)} />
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

        <p className="mt-5 rounded-xl bg-secondary/80 p-3.5 text-xs leading-relaxed text-muted-foreground">
          💡 <strong>Insight:</strong> {island.insight}
        </p>

        {island.warnings && island.warnings.length > 0 && (
          <div className="mt-4 rounded-xl bg-red-500/5 border border-red-500/10 p-3.5 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400 flex items-center gap-1.5">
              <AlertCircle className="h-4 w-4" /> Pontos não saudáveis
            </p>
            <ul className="space-y-1.5">
              {island.warnings.map((w, idx) => (
                <li key={idx} className="text-xs text-foreground/90 font-medium leading-relaxed pl-1 flex items-start gap-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 space-y-2 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
            Indicadores principais
          </p>
          <div className="divide-y divide-border">
            {island.metrics.map((m) => (
              <div key={m.label} className="flex items-center justify-between py-2.5">
                <span className="text-sm text-muted-foreground">{m.label}</span>
                <span className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground">{m.value}</span>
                  {m.trend !== undefined && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 text-xs font-semibold",
                        m.trend >= 0 ? "text-healthy" : "text-critical",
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

        {/* View Advanced Page Button */}
        <div className="mt-auto pt-6 border-t border-border/80">
          <Link
            to="/ilha/$id"
            params={{ id: island.id }}
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95 shadow-[var(--shadow-soft)]"
          >
            Ver Detalhes Avançados
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
