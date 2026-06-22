import { motion, useSpring, useMotionValue } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { statusLabel, type Island } from "@/data/islands";
import { IslandIcon } from "./IslandIcon";

const statusDot: Record<Island["status"], string> = {
  saudavel: "bg-healthy",
  atencao: "bg-warning",
  critico: "bg-critical",
};

const statusBadge: Record<Island["status"], string> = {
  saudavel: "bg-healthy-soft text-healthy",
  atencao: "bg-warning-soft text-warning",
  critico: "bg-critical-soft text-critical",
};

interface IslandStyle {
  borderAccent: string;
  bgGlow: string;
  shadowColor: string;
  iconBg: string;
  accentColor: string;
}

const islandStyles: Record<string, IslandStyle> = {
  captacao: {
    borderAccent: "bg-gradient-to-r from-amber-400 to-orange-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(245, 158, 11, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(245, 158, 11, 0.18)",
    iconBg: "bg-amber-50 dark:bg-amber-950/20",
    accentColor: "#f59e0b",
  },
  redes: {
    borderAccent: "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(236, 72, 153, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(236, 72, 153, 0.18)",
    iconBg: "bg-purple-50 dark:bg-purple-950/20",
    accentColor: "#ec4899",
  },
  anuncios: {
    borderAccent: "bg-gradient-to-r from-purple-500 to-violet-600",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(139, 92, 246, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(139, 92, 246, 0.18)",
    iconBg: "bg-violet-50 dark:bg-violet-950/20",
    accentColor: "#8b5cf6",
  },
  pessoas: {
    borderAccent: "bg-gradient-to-r from-teal-500 to-emerald-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(13, 148, 136, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(13, 148, 136, 0.18)",
    iconBg: "bg-teal-50 dark:bg-teal-950/20",
    accentColor: "#0d9488",
  },
  jornada: {
    borderAccent: "bg-gradient-to-r from-cyan-500 to-blue-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(6, 182, 212, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(6, 182, 212, 0.18)",
    iconBg: "bg-cyan-50 dark:bg-cyan-950/20",
    accentColor: "#06b6d4",
  },
  financeiro: {
    borderAccent: "bg-gradient-to-r from-emerald-500 to-green-600",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(16, 185, 129, 0.18)",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/20",
    accentColor: "#10b981",
  },
  mercado: {
    borderAccent: "bg-gradient-to-r from-indigo-500 to-blue-600",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(99, 102, 241, 0.18)",
    iconBg: "bg-indigo-50 dark:bg-indigo-950/20",
    accentColor: "#6366f1",
  },
  qualidade: {
    borderAccent: "bg-gradient-to-r from-yellow-500 to-amber-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(234, 179, 8, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(234, 179, 8, 0.18)",
    iconBg: "bg-yellow-50 dark:bg-yellow-950/20",
    accentColor: "#eab308",
  },
  contratos: {
    borderAccent: "bg-gradient-to-r from-rose-500 to-red-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(244, 63, 94, 0.06) 0%, transparent 70%)",
    shadowColor: "rgba(244, 63, 94, 0.18)",
    iconBg: "bg-rose-50 dark:bg-rose-950/20",
    accentColor: "#f43f5e",
  },
};

interface IslandCardProps {
  island: Island;
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
}

export function IslandCard({ island, selected, dimmed, onSelect }: IslandCardProps) {
  const positive = island.trend >= 0;
  const style = islandStyles[island.id] || islandStyles.captacao;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      initial={false}
      animate={{
        y: selected ? -8 : 0,
        opacity: dimmed ? 0.55 : 1,
        scale: dimmed ? 0.975 : 1,
        boxShadow: selected
          ? `0 24px 40px -12px ${style.shadowColor}, 0 0 0 2px ${style.accentColor}22`
          : "0 4px 16px -8px rgba(0,0,0,0.08)",
      }}
      whileHover={{
        y: dimmed ? 0 : -7,
        scale: dimmed ? 0.975 : 1.015,
        boxShadow: `0 20px 36px -12px ${style.shadowColor}`,
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 340, damping: 28 }}
      style={{ backgroundImage: style.bgGlow }}
      className={cn(
        "group relative flex w-full flex-col rounded-2xl border bg-card p-5 text-left overflow-hidden cursor-pointer",
        "transition-colors duration-200",
        selected
          ? "border-primary/50 ring-2 ring-primary/15"
          : "border-border hover:border-primary/25",
      )}
    >
      {/* Top Accent Strip — animates width on hover */}
      <div className={cn("absolute top-0 left-0 right-0 h-[3px]", style.borderAccent)} />

      {/* Subtle island waterline */}
      <span className="island-base" aria-hidden="true" />

      {/* Header row: icon + trend badge */}
      <div className="flex items-start justify-between gap-3 w-full">
        <motion.span
          animate={selected ? { scale: 1.12, rotate: -3 } : { scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.15, rotate: -4 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          className={cn(
            "flex h-11 w-fit shrink-0 items-center justify-center rounded-xl p-2 transition-colors duration-300",
            selected ? "bg-primary/10" : style.iconBg,
          )}
        >
          <IslandIcon id={island.id} isHovered={selected} className="h-6 w-6" />
        </motion.span>

        <motion.span
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold",
            positive ? "bg-healthy-soft text-healthy" : "bg-critical-soft text-critical",
          )}
        >
          {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {Math.abs(island.trend)}%
        </motion.span>
      </div>

      {/* Name */}
      <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
        {island.name}
      </p>

      {/* Value — slides slightly on hover */}
      <motion.p
        animate={{ x: selected ? 3 : 0 }}
        className="mt-1 font-display text-2xl font-bold leading-tight text-foreground"
      >
        {island.value}
      </motion.p>
      <p className="text-xs text-muted-foreground">{island.unit}</p>

      {/* Health bar — fills to health% */}
      <div className="mt-4 h-1.5 rounded-full bg-secondary/80 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${island.health}%` }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className={cn(
            "h-full rounded-full",
            island.health >= 90 ? "bg-healthy" : island.health >= 60 ? "bg-warning" : "bg-critical"
          )}
        />
      </div>

      {/* Status badge */}
      <div className="mt-3 flex items-center gap-2">
        <span className={cn("h-2 w-2 rounded-full animate-pulse", statusDot[island.status])} />
        <span
          className={cn(
            "rounded-md px-2 py-0.5 text-xs font-semibold",
            statusBadge[island.status],
          )}
        >
          {statusLabel[island.status]} · {island.health}%
        </span>

        {/* Warning dot if island has non-conformances */}
        {island.warnings && island.warnings.length > 0 && !selected && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="ml-auto flex items-center gap-1 text-[10px] font-semibold text-warning/80"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-warning animate-pulse" />
            {island.warnings.length} ponto{island.warnings.length > 1 ? "s" : ""}
          </motion.span>
        )}
      </div>
    </motion.button>
  );
}
