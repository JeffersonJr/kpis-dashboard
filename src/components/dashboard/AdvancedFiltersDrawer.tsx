import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, SlidersHorizontal, Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdvancedFiltersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: AdvancedFilters) => void;
}

export interface AdvancedFilters {
  statusFilters: string[];
  healthMin: number;
  healthMax: number;
  sortBy: string;
  showOnlyAlerts: boolean;
  islandTypes: string[];
}

const defaultFilters: AdvancedFilters = {
  statusFilters: [],
  healthMin: 0,
  healthMax: 100,
  sortBy: "name",
  showOnlyAlerts: false,
  islandTypes: [],
};

const STATUS_OPTIONS = [
  { id: "saudavel", label: "Saudável", color: "bg-healthy", textColor: "text-healthy", bgSoft: "bg-healthy-soft" },
  { id: "atencao", label: "Atenção", color: "bg-warning", textColor: "text-warning", bgSoft: "bg-warning-soft" },
  { id: "critico", label: "Alerta", color: "bg-critical", textColor: "text-critical", bgSoft: "bg-critical-soft" },
];

const ISLAND_TYPES = [
  "Captação de Imóveis",
  "Redes Sociais",
  "Anúncios",
  "Pessoas e Equipe",
  "Jornada do Cliente",
  "Financeiro",
  "Inteligência de Mercado",
  "Qualidade",
  "Contratos e Propostas",
];

const SORT_OPTIONS = [
  { id: "name", label: "Nome (A-Z)" },
  { id: "health-asc", label: "Saúde (menor primeiro)" },
  { id: "health-desc", label: "Saúde (maior primeiro)" },
  { id: "trend-desc", label: "Tendência (maior)" },
];

function ChipToggle({
  active,
  onClick,
  children,
  colorClass,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  colorClass?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-all duration-150",
        active
          ? cn("border-transparent text-foreground", colorClass ?? "bg-primary/10 text-primary")
          : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
      )}
    >
      {active && <Check className="h-3 w-3" />}
      {children}
    </button>
  );
}

export function AdvancedFiltersDrawer({ isOpen, onClose, onApply }: AdvancedFiltersDrawerProps) {
  const [filters, setFilters] = useState<AdvancedFilters>(defaultFilters);

  const toggleStatus = (id: string) => {
    setFilters((prev) => ({
      ...prev,
      statusFilters: prev.statusFilters.includes(id)
        ? prev.statusFilters.filter((s) => s !== id)
        : [...prev.statusFilters, id],
    }));
  };

  const toggleIsland = (name: string) => {
    setFilters((prev) => ({
      ...prev,
      islandTypes: prev.islandTypes.includes(name)
        ? prev.islandTypes.filter((n) => n !== name)
        : [...prev.islandTypes, name],
    }));
  };

  const handleReset = () => setFilters(defaultFilters);

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const activeCount =
    filters.statusFilters.length +
    filters.islandTypes.length +
    (filters.showOnlyAlerts ? 1 : 0) +
    (filters.healthMin > 0 || filters.healthMax < 100 ? 1 : 0) +
    (filters.sortBy !== "name" ? 1 : 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-[var(--shadow-float)] border-l border-border"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border/80 px-5 py-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-5 w-5 text-primary" />
                <h2 className="font-display text-base font-bold text-foreground">Filtros Avançados</h2>
                {activeCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {activeCount}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="rounded-xl p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-7">
              {/* Status */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3">
                  Status de Saúde
                </label>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((opt) => (
                    <ChipToggle
                      key={opt.id}
                      active={filters.statusFilters.includes(opt.id)}
                      onClick={() => toggleStatus(opt.id)}
                      colorClass={cn(opt.bgSoft, opt.textColor)}
                    >
                      <span className={cn("h-2 w-2 rounded-full", opt.color)} />
                      {opt.label}
                    </ChipToggle>
                  ))}
                </div>
                <div className="mt-3 rounded-xl bg-secondary/50 p-3 space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-healthy" />Saudável</span>
                    <span className="font-mono font-semibold text-foreground">90% – 100%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-warning" />Atenção</span>
                    <span className="font-mono font-semibold text-foreground">60% – 89%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-critical" />Alerta</span>
                    <span className="font-mono font-semibold text-foreground">0% – 59%</span>
                  </div>
                </div>
              </div>

              {/* Health range */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3">
                  Faixa de Saúde: {filters.healthMin}% – {filters.healthMax}%
                </label>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                      <span>Mínimo</span><span>{filters.healthMin}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={filters.healthMin}
                      onChange={(e) =>
                        setFilters((prev) => ({ ...prev, healthMin: Math.min(Number(e.target.value), prev.healthMax - 5) }))
                      }
                      className="w-full accent-primary"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                      <span>Máximo</span><span>{filters.healthMax}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={filters.healthMax}
                      onChange={(e) =>
                        setFilters((prev) => ({ ...prev, healthMax: Math.max(Number(e.target.value), prev.healthMin + 5) }))
                      }
                      className="w-full accent-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3">
                  Ordenar por
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setFilters((prev) => ({ ...prev, sortBy: opt.id }))}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all",
                        filters.sortBy === opt.id
                          ? "border-primary/60 bg-primary/5 text-primary ring-1 ring-primary/20"
                          : "border-border bg-secondary/30 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Only alerts toggle */}
              <div className="flex items-center justify-between rounded-2xl border border-border bg-secondary/30 px-4 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-foreground">Somente com alertas</p>
                  <p className="text-xs text-muted-foreground">Exibir apenas ilhas com avisos ativos</p>
                </div>
                <button
                  onClick={() => setFilters((prev) => ({ ...prev, showOnlyAlerts: !prev.showOnlyAlerts }))}
                  className={cn(
                    "relative inline-flex h-6 w-10 items-center rounded-full transition-colors duration-200",
                    filters.showOnlyAlerts ? "bg-primary" : "bg-secondary"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200",
                      filters.showOnlyAlerts ? "translate-x-5" : "translate-x-1"
                    )}
                  />
                </button>
              </div>

              {/* Island types */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3">
                  Ilhas específicas
                </label>
                <div className="flex flex-wrap gap-2">
                  {ISLAND_TYPES.map((name) => (
                    <ChipToggle
                      key={name}
                      active={filters.islandTypes.includes(name)}
                      onClick={() => toggleIsland(name)}
                      colorClass="bg-primary/10 text-primary"
                    >
                      {name}
                    </ChipToggle>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="border-t border-border/80 px-5 py-4 flex gap-3">
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                Limpar
              </button>
              <button
                onClick={handleApply}
                className="flex-1 rounded-xl bg-primary py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95"
              >
                Aplicar filtros {activeCount > 0 && `(${activeCount})`}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
