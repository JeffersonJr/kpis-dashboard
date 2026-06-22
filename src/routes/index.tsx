import { useMemo, useState, useEffect } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Search,
  Bell,
  ChevronDown,
  Calendar,
  SlidersHorizontal,
  ArrowRight,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Settings,
  User,
  Trash2,
  HelpCircle,
  Moon,
  Sun,
  LogOut,
} from "lucide-react";
import { getFilteredIslands, overview } from "@/data/islands";
import { IslandCard } from "@/components/dashboard/IslandCard";
import { DetailPanel } from "@/components/dashboard/DetailPanel";
import { HealthRing } from "@/components/dashboard/HealthRing";
import { AlbertModal } from "@/components/dashboard/AlbertModal";
import { FilterDropdown } from "@/components/dashboard/FilterMenu";
import { TourGuide } from "@/components/dashboard/TourGuide";
import { AdvancedFiltersDrawer, type AdvancedFilters } from "@/components/dashboard/AdvancedFiltersDrawer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cérebro do CRM — Visão por Ilhas" },
      {
        name: "description",
        content:
          "Painel minimalista e interativo da operação imobiliária, com KPIs organizados por ilhas.",
      },
      { property: "og:title", content: "Cérebro do CRM — Visão por Ilhas" },
      {
        property: "og:description",
        content:
          "Painel minimalista e interativo da operação imobiliária, com KPIs organizados por ilhas.",
      },
    ],
  }),
  component: Dashboard,
});

const initialAlerts = [
  { id: 1, type: "warning", tone: "text-warning", bg: "bg-warning-soft", text: "12 imóveis sem fotos profissionais" },
  { id: 2, type: "critical", tone: "text-critical", bg: "bg-critical-soft", text: "8 leads sem próximo passo há 6h" },
  { id: 3, type: "success", tone: "text-healthy", bg: "bg-healthy-soft", text: "Campanha do Instagram com excelente resultado" },
];

function Dashboard() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isAlbertOpen, setIsAlbertOpen] = useState(false);
  const [isTourActive, setIsTourActive] = useState(false);
  const [tourKey, setTourKey] = useState(0); // increment to force restart
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_advancedFilters, setAdvancedFilters] = useState<AdvancedFilters | null>(null);
  
  // Filter States
  const [dateRange, setDateRange] = useState("01 – 31 Mai, 2025");
  const [unit, setUnit] = useState("Todas as unidades");
  const [team, setTeam] = useState("Todas as equipes");

  // Notifications & Profile states
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [alertsList, setAlertsList] = useState(initialAlerts);

  // Auto-start guided tour for new users
  useEffect(() => {
    const hasCompletedTour = localStorage.getItem("crm_tour_completed");
    if (!hasCompletedTour) {
      setIsTourActive(true);
    }
  }, []);

  // Keyboard Shortcuts Hook
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Cmd+K or Ctrl+K to open Albert Modal
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsAlbertOpen((prev) => !prev);
      }

      // Escape to close everything
      if (e.key === "Escape") {
        setIsAlbertOpen(false);
        setIsNotificationsOpen(false);
        setIsProfileOpen(false);
        setSelectedId(null);
        setIsTourActive(false);
      }

      // Number keys 1-9 to select islands
      if (!isAlbertOpen && !isTourActive && e.key >= "1" && e.key <= "9") {
        const index = parseInt(e.key) - 1;
        const targetIsland = filteredIslands[index];
        if (targetIsland) {
          setSelectedId((cur) => (cur === targetIsland.id ? null : targetIsland.id));
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAlbertOpen, isTourActive]);

  // Compute filtered islands based on selected filters
  const filteredIslands = useMemo(
    () => getFilteredIslands(dateRange, unit, team),
    [dateRange, unit, team]
  );

  const selected = useMemo(
    () => filteredIslands.find((i) => i.id === selectedId) ?? null,
    [selectedId, filteredIslands]
  );

  const handleClearAlert = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setAlertsList((prev) => prev.filter((a) => a.id !== id));
  };

  const handleCloseTour = () => {
    setIsTourActive(false);
    localStorage.setItem("crm_tour_completed", "true");
  };

  const handleStartTour = () => {
    setTourKey((k) => k + 1); // force remount → always starts from step 0
    setIsTourActive(true);
    setIsProfileOpen(false);
  };

  return (
    <div className="min-h-screen">
      <Header
        onOpenAlbert={() => setIsAlbertOpen(true)}
        isNotificationsOpen={isNotificationsOpen}
        setIsNotificationsOpen={setIsNotificationsOpen}
        isProfileOpen={isProfileOpen}
        setIsProfileOpen={setIsProfileOpen}
        alertsList={alertsList}
        onClearAlert={handleClearAlert}
        onStartTour={handleStartTour}
      />

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <FilterBar
          dateRange={dateRange}
          setDateRange={setDateRange}
          unit={unit}
          setUnit={setUnit}
          team={team}
          setTeam={setTeam}
          onOpenAdvancedFilters={() => setIsAdvancedFiltersOpen(true)}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
          {/* Left: Albert + archipelago */}
          <div className="space-y-6">
            <AlbertHero />

            <section aria-label="Indicadores por ilha">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-sm font-semibold text-foreground">
                  Ilhas da operação
                </h2>
                <div className="flex items-center gap-3">
                  <span className="hidden md:inline text-[11px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-md font-mono">
                    Atalho: Teclas 1-9
                  </span>
                  <p className="text-xs text-muted-foreground">
                    Toque em uma ilha para ver seus indicadores
                  </p>
                </div>
              </div>

              <div id="islands-grid-container" className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                {filteredIslands.map((island) => (
                  <IslandCard
                    key={island.id}
                    island={island}
                    selected={selected?.id === island.id}
                    dimmed={selected !== null && selected.id !== island.id}
                    onSelect={() =>
                      setSelectedId((cur) => (cur === island.id ? null : island.id))
                    }
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Right rail: general summary and alerts */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <ResumoGeral />
            <Alertas alerts={alertsList} onClear={handleClearAlert} />
          </aside>
        </div>
      </main>

      {/* Floating Side Drawer for Island Details */}
      <DetailPanel island={selected} onClose={() => setSelectedId(null)} />

      {/* Advanced Filters Drawer */}
      <AdvancedFiltersDrawer
        isOpen={isAdvancedFiltersOpen}
        onClose={() => setIsAdvancedFiltersOpen(false)}
        onApply={(filters) => setAdvancedFilters(filters)}
      />

      {/* Albert Assistant Modal */}
      <AlbertModal isOpen={isAlbertOpen} onClose={() => setIsAlbertOpen(false)} />

      {/* Interactive Guided Onboarding Tour */}
      <TourGuide key={tourKey} isActive={isTourActive} onClose={handleCloseTour} />
    </div>
  );
}

interface HeaderProps {
  onOpenAlbert: () => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (open: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
  alertsList: typeof initialAlerts;
  onClearAlert: (id: number, e: React.MouseEvent) => void;
  onStartTour: () => void;
}

function Header({
  onOpenAlbert,
  isNotificationsOpen,
  setIsNotificationsOpen,
  isProfileOpen,
  setIsProfileOpen,
  alertsList,
  onClearAlert,
  onStartTour,
}: HeaderProps) {
  // Theme Toggle simulation
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground shadow-[var(--shadow-soft)]">
            <Bot className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-base font-bold tracking-tight text-foreground">
              Cérebro do CRM
            </p>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Visão inteligente da sua operação imobiliária
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Ask Albert Bar */}
          <button
            id="albert-search-button"
            onClick={onOpenAlbert}
            className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground shadow-[var(--shadow-soft)] hover:border-primary/40 transition-colors"
          >
            <Search className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Pergunte ao Albert…</span>
            <kbd className="ml-2 rounded-md bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              ⌘K
            </kbd>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              id="notifications-bell-button"
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen);
                setIsProfileOpen(false);
              }}
              aria-label="Notificações"
              className={cn(
                "relative flex h-10 w-10 items-center justify-center rounded-xl border bg-card text-muted-foreground transition-all hover:text-foreground",
                isNotificationsOpen ? "border-primary/60 ring-2 ring-primary/10 text-foreground" : "border-border"
              )}
            >
              <Bell className="h-5 w-5" />
              {alertsList.length > 0 && (
                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-critical animate-pulse" />
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-float)] z-30 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between border-b border-border/80 pb-2 mb-2">
                  <h4 className="text-xs font-bold uppercase text-foreground">Notificações</h4>
                  <span className="text-[10px] bg-secondary text-muted-foreground px-1.5 py-0.5 rounded-full font-semibold">
                    {alertsList.length} novas
                  </span>
                </div>
                {alertsList.length === 0 ? (
                  <p className="text-xs text-muted-foreground text-center py-4">Nenhuma notificação</p>
                ) : (
                  <div className="space-y-2">
                    {alertsList.map((alert) => (
                      <div key={alert.id} className="flex gap-2 items-start p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-xs text-foreground group">
                        <span className={cn("p-1 rounded-lg shrink-0 mt-0.5", alert.bg, alert.tone)}>
                          {alert.type === "critical" ? <Clock className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        </span>
                        <span className="flex-1 leading-snug">{alert.text}</span>
                        <button
                          onClick={(e) => onClearAlert(alert.id, e)}
                          className="text-muted-foreground hover:text-critical opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="relative">
            <button
              id="user-profile-button"
              onClick={() => {
                setIsProfileOpen(!isProfileOpen);
                setIsNotificationsOpen(false);
              }}
              className={cn(
                "flex items-center gap-2 rounded-xl border bg-card py-1.5 pl-1.5 pr-2.5 transition-all hover:border-primary/40",
                isProfileOpen ? "border-primary/60 ring-2 ring-primary/10" : "border-border"
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
                J
              </span>
              <div className="hidden leading-tight sm:block text-left">
                <p className="text-sm font-semibold text-foreground">Johan</p>
                <p className="text-[11px] text-muted-foreground">Gestor</p>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-border bg-card p-1.5 shadow-[var(--shadow-float)] z-30 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-3 py-2.5 border-b border-border/80 mb-1">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">J</span>
                    <div>
                      <p className="text-xs font-semibold text-foreground">Johan Silva</p>
                      <p className="text-[10px] text-muted-foreground">johan@crmcerebro.com</p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    onStartTour();
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs text-primary font-bold hover:bg-primary/5 transition-colors"
                >
                  <HelpCircle className="h-4 w-4" />
                  Iniciar Tour Guiado
                  <span className="ml-auto text-[10px] bg-primary/10 px-1.5 py-0.5 rounded font-mono">Tour</span>
                </button>
                <Link
                  to="/perfil"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <User className="h-4 w-4" />
                  Meu Perfil
                </Link>
                <Link
                  to="/configuracoes"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <Settings className="h-4 w-4" />
                  Configurações
                </Link>
                <button
                  onClick={toggleDarkMode}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {isDarkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                    Modo Escuro
                  </span>
                  <span className={cn(
                    "relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200",
                    isDarkMode ? "bg-primary" : "bg-secondary"
                  )}>
                    <span className={cn(
                      "inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200",
                      isDarkMode ? "translate-x-4" : "translate-x-1"
                    )} />
                  </span>
                </button>
                <div className="border-t border-border/80 my-1" />
                <Link
                  to="/login"
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs text-critical hover:bg-critical-soft transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Sair do Painel
                </Link>
              </div>

            )}
          </div>
        </div>
      </div>
    </header>
  );
}

interface FilterBarProps {
  dateRange: string;
  setDateRange: (val: string) => void;
  unit: string;
  setUnit: (val: string) => void;
  team: string;
  setTeam: (val: string) => void;
  onOpenAdvancedFilters: () => void;
}

function FilterBar({ dateRange, setDateRange, unit, setUnit, team, setTeam, onOpenAdvancedFilters }: FilterBarProps) {
  return (
    <div id="filter-bar-container" className="flex flex-wrap items-center gap-3 py-6">
      <FilterDropdown
        label="Período"
        icon={<Calendar className="h-4 w-4" />}
        options={["01 – 31 Mai, 2025", "Últimos 7 dias", "Últimos 30 dias", "Ano Atual (2025)"]}
        selected={dateRange}
        onChange={setDateRange}
      />
      <FilterDropdown
        label="Unidade"
        options={["Todas as unidades", "Unidade Jardins", "Unidade Pinheiros", "Unidade Alphaville"]}
        selected={unit}
        onChange={setUnit}
      />
      <FilterDropdown
        label="Equipe"
        options={["Todas as equipes", "Equipe Alpha", "Equipe Beta", "Equipe Premium"]}
        selected={team}
        onChange={setTeam}
      />
        <button
          onClick={() => onOpenAdvancedFilters()}
          className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-secondary/40 shadow-[var(--shadow-soft)]"
        >
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          Filtros Avançados
        </button>
    </div>
  );
}

function AlbertHero() {
  return (
    <motion.div
      id="albert-hero-container"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-6"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground shadow-[var(--shadow-island)]">
              <Bot className="h-7 w-7" />
            </span>
            <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-healthy" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-foreground">Bom dia, Johan! 👋</p>
            <p className="text-sm text-muted-foreground">
              Sua operação está{" "}
              <span className="font-semibold text-healthy">{overview.health}% saudável</span> hoje.
            </p>
          </div>
        </div>

        <Link
          to="/diagnostico"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          Ver diagnóstico completo
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.div>
  );
}

function ResumoGeral() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <h3 className="font-display text-sm font-semibold text-foreground">Resumo geral</h3>
      <div className="mt-4 flex flex-col items-center">
        <HealthRing value={overview.health} />
      </div>
      <div className="mt-5 space-y-2.5">
        <LegendRow color="bg-healthy" label="áreas saudáveis" value={overview.healthy} />
        <LegendRow color="bg-warning" label="áreas em atenção" value={overview.attention} />
        <LegendRow color="bg-critical" label="áreas críticas" value={overview.critical} />
      </div>
    </div>
  );
}

function LegendRow({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="flex items-center gap-2 text-muted-foreground">
        <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
        {label}
      </span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  );
}

interface AlertasProps {
  alerts: typeof initialAlerts;
  onClear: (id: number, e: React.MouseEvent) => void;
}

function Alertas({ alerts, onClear }: AlertasProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm font-semibold text-foreground">Alertas Ativos</h3>
        <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
          {alerts.length}
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {alerts.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-2">Todos os alertas foram resolvidos!</p>
        ) : (
          alerts.map((a) => {
            const Icon = a.type === "critical" ? Clock : AlertTriangle;
            return (
              <div key={a.id} className="flex items-start justify-between gap-3 group">
                <div className="flex items-start gap-3">
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${a.bg} ${a.tone}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-snug text-foreground">{a.text}</p>
                </div>
                <button
                  onClick={(e) => onClear(a.id, e)}
                  className="text-muted-foreground hover:text-critical opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-secondary"
                  title="Marcar como lido"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>
      <Link
        to="/diagnostico"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:opacity-80"
      >
        Ver diagnóstico detalhado
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
