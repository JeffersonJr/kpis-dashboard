import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { statusLabel, type Island } from "@/data/islands";
import { IslandIcon } from "./IslandIcon";

const statusColor: Record<Island["status"], string> = {
  saudavel: "text-healthy",
  atencao: "text-warning",
  critico: "text-critical",
};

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
  badgeBg: string;
  badgeText: string;
  iconBg: string;
}

const islandStyles: Record<string, IslandStyle> = {
  captacao: {
    borderAccent: "bg-gradient-to-r from-amber-500 to-orange-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(245, 158, 11, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(245, 158, 11, 0.15)",
    badgeBg: "bg-amber-100/80 dark:bg-amber-950/30",
    badgeText: "text-amber-800 dark:text-amber-300",
    iconBg: "bg-amber-50 dark:bg-amber-950/20",
  },
  redes: {
    borderAccent: "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(236, 72, 153, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(236, 72, 153, 0.15)",
    badgeBg: "bg-purple-100/80 dark:bg-purple-950/30",
    badgeText: "text-purple-800 dark:text-purple-300",
    iconBg: "bg-purple-50 dark:bg-purple-950/20",
  },
  anuncios: {
    borderAccent: "bg-gradient-to-r from-purple-500 to-violet-600",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(139, 92, 246, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(139, 92, 246, 0.15)",
    badgeBg: "bg-violet-100/80 dark:bg-violet-950/30",
    badgeText: "text-violet-800 dark:text-violet-300",
    iconBg: "bg-violet-50 dark:bg-violet-950/20",
  },
  pessoas: {
    borderAccent: "bg-gradient-to-r from-teal-500 to-emerald-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(13, 148, 136, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(13, 148, 136, 0.15)",
    badgeBg: "bg-teal-100/80 dark:bg-teal-950/30",
    badgeText: "text-teal-800 dark:text-teal-300",
    iconBg: "bg-teal-50 dark:bg-teal-950/20",
  },
  jornada: {
    borderAccent: "bg-gradient-to-r from-cyan-500 to-blue-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(6, 182, 212, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(6, 182, 212, 0.15)",
    badgeBg: "bg-cyan-100/80 dark:bg-cyan-950/30",
    badgeText: "text-cyan-800 dark:text-cyan-300",
    iconBg: "bg-cyan-50 dark:bg-cyan-950/20",
  },
  financeiro: {
    borderAccent: "bg-gradient-to-r from-emerald-500 to-green-600",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(16, 185, 129, 0.15)",
    badgeBg: "bg-emerald-100/80 dark:bg-emerald-950/30",
    badgeText: "text-emerald-800 dark:text-emerald-300",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/20",
  },
  mercado: {
    borderAccent: "bg-gradient-to-r from-indigo-500 to-blue-600",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(99, 102, 241, 0.15)",
    badgeBg: "bg-indigo-100/80 dark:bg-indigo-950/30",
    badgeText: "text-indigo-800 dark:text-indigo-300",
    iconBg: "bg-indigo-50 dark:bg-indigo-950/20",
  },
  qualidade: {
    borderAccent: "bg-gradient-to-r from-yellow-500 to-amber-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(234, 179, 8, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(234, 179, 8, 0.15)",
    badgeBg: "bg-yellow-100/80 dark:bg-yellow-950/30",
    badgeText: "text-yellow-800 dark:text-yellow-300",
    iconBg: "bg-yellow-50 dark:bg-yellow-950/20",
  },
  contratos: {
    borderAccent: "bg-gradient-to-r from-rose-500 to-red-500",
    bgGlow: "radial-gradient(circle at 10% 20%, rgba(244, 63, 94, 0.05) 0%, transparent 70%)",
    shadowColor: "rgba(244, 63, 94, 0.15)",
    badgeBg: "bg-rose-100/80 dark:bg-rose-950/30",
    badgeText: "text-rose-800 dark:text-rose-300",
    iconBg: "bg-rose-50 dark:bg-rose-950/20",
  },
};

interface IslandCardProps {
  island: Island;
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
}

export function IslandCard({ island, selected, dimmed, onSelect }: IslandCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const positive = island.trend >= 0;
  const style = islandStyles[island.id] || islandStyles.captacao;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-pressed={selected}
      initial={false}
      animate={{
        y: selected ? -6 : 0,
        opacity: dimmed ? 0.6 : 1,
        scale: dimmed ? 0.985 : 1,
        boxShadow: selected ? `0 20px 30px -10px ${style.shadowColor}` : "0 10px 20px -15px rgba(0,0,0,0.1)",
      }}
      whileHover={{
        y: -6,
        boxShadow: `0 20px 30px -10px ${style.shadowColor}`,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      style={{
        backgroundImage: style.bgGlow,
      }}
      className={cn(
        "group relative flex w-full flex-col rounded-2xl border bg-card p-5 text-left overflow-hidden",
        "transition-colors duration-300",
        selected
          ? "border-primary/60 ring-2 ring-primary/20"
          : "border-border hover:border-primary/30",
      )}
    >
      {/* Top Accent Strip */}
      <div className={cn("absolute top-0 left-0 right-0 h-1.5", style.borderAccent)} />

      <span className="island-base" aria-hidden="true" />

      <div className="flex items-start justify-between gap-3 w-full">
        <span
          className={cn(
            "flex h-11 w-fit shrink-0 items-center justify-center rounded-xl p-2 transition-all duration-300",
            selected ? "bg-primary/10" : style.iconBg,
          )}
        >
          <IslandIcon id={island.id} isHovered={isHovered} className="h-6 w-6" />
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold transition-transform duration-300 group-hover:scale-105",
            positive ? "bg-healthy-soft text-healthy" : "bg-critical-soft text-critical",
          )}
        >
          {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {Math.abs(island.trend)}%
        </span>
      </div>

      <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
        {island.name}
      </p>
      <p className="mt-1 font-display text-2xl font-bold leading-tight text-foreground transition-all duration-300 group-hover:translate-x-0.5">
        {island.value}
      </p>
      <p className="text-xs text-muted-foreground">{island.unit}</p>

      <div className="mt-4 flex items-center gap-2">
        <span className={cn("h-2.5 w-2.5 rounded-full animate-pulse", statusDot[island.status])} />
        <span
          className={cn(
            "rounded-md px-2 py-0.5 text-xs font-semibold transition-colors duration-300",
            statusBadge[island.status],
          )}
        >
          {statusLabel[island.status]} · {island.health}%
        </span>
      </div>
    </motion.button>
  );
}

