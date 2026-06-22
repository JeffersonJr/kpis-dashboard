import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  AlertCircle,
  TrendingUp,
  Activity,
  CheckCircle,
  FileSignature,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { islands } from "@/data/islands";
import { IslandIcon } from "@/components/dashboard/IslandIcon";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ilha/$id")({
  head: () => ({
    meta: [
      { title: "Detalhamento da Ilha — Cérebro do CRM" },
    ],
  }),
  component: IslandDetailPage,
});

// Mock dynamic historic data generator
const generateHistoryData = (islandId: string) => {
  const seed = islandId.charCodeAt(0) % 5;
  return [
    { name: "Semana 1", valor: 70 + seed * 4 },
    { name: "Semana 2", valor: 75 + seed * 3 },
    { name: "Semana 3", valor: 72 + seed * 5 },
    { name: "Semana 4", valor: 85 + seed * 2 },
  ];
};

function IslandDetailPage() {
  const { id } = useParams({ from: "/ilha/$id" });
  const island = islands.find((i) => i.id === id);

  if (!island) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
        <h2 className="text-xl font-bold text-foreground">Ilha não encontrada</h2>
        <Link to="/" className="mt-4 rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground">
          Voltar ao Início
        </Link>
      </div>
    );
  }

  const historyData = generateHistoryData(island.id);
  const positive = island.trend >= 0;

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 p-1">
              <IslandIcon id={island.id} className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-lg font-bold text-foreground">
                {island.name}
              </h1>
              <p className="text-xs text-muted-foreground">
                Detalhamento analítico e auditoria da ilha
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 space-y-8">
        {/* Top bar indicators */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">Valor Atual</p>
              <h3 className="font-display text-2xl font-bold text-foreground mt-1">{island.value}</h3>
              <p className="text-[11px] text-muted-foreground">{island.unit}</p>
            </div>
            <span className="text-primary/20">
              <IslandIcon id={island.id} className="h-10 w-10" />
            </span>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">Saúde da Ilha</p>
              <h3 className="font-display text-2xl font-bold text-foreground mt-1">{island.health}%</h3>
              <span className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold mt-1",
                island.status === "saudavel" ? "bg-healthy-soft text-healthy" : "bg-warning-soft text-warning"
              )}>
                {island.status === "saudavel" ? "Saudável" : "Em Atenção"}
              </span>
            </div>
            <Activity className={cn("h-8 w-8", island.status === "saudavel" ? "text-healthy" : "text-warning")} />
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase">Tendência</p>
              <h3 className="font-display text-2xl font-bold text-foreground mt-1">
                {positive ? "+" : ""}{island.trend}%
              </h3>
              <p className="text-[10px] text-muted-foreground">vs mês anterior</p>
            </div>
            <span className={cn("p-2 rounded-xl", positive ? "bg-healthy-soft text-healthy" : "bg-critical-soft text-critical")}>
              {positive ? <ArrowUpRight className="h-6 w-6" /> : <ArrowDownRight className="h-6 w-6" />}
            </span>
          </div>
        </div>

        {/* Charts & Detail metrics */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* History Chart */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
            <h3 className="mb-4 font-display text-sm font-bold text-foreground">Histórico de Performance (Semanas)</h3>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={historyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" />
                  <YAxis domain={[50, 100]} fontSize={11} stroke="#94a3b8" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="valor"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fill="#3b82f6"
                    fillOpacity={0.1}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed metrics list */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] flex flex-col justify-between">
            <div>
              <h3 className="mb-4 font-display text-sm font-bold text-foreground">Sub-Indicadores Detalhados</h3>
              <div className="divide-y divide-border">
                {island.metrics.map((m) => (
                  <div key={m.label} className="flex items-center justify-between py-3">
                    <span className="text-sm text-muted-foreground">{m.label}</span>
                    <span className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">{m.value}</span>
                      {m.trend !== undefined && (
                        <span className={cn(
                          "inline-flex items-center gap-0.5 text-xs font-semibold",
                          m.trend >= 0 ? "text-healthy" : "text-critical"
                        )}>
                          {m.trend >= 0 ? "+" : ""}{m.trend}%
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 rounded-xl bg-secondary/80 p-3.5 text-xs leading-relaxed text-muted-foreground">
              💡 <strong>Insight do Albert:</strong> {island.insight}
            </p>
          </div>
        </div>

        {/* Warnings and actions list */}
        {island.warnings && island.warnings.length > 0 && (
          <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] space-y-4">
            <h3 className="font-display text-sm font-bold text-foreground flex items-center gap-2 text-critical">
              <AlertCircle className="h-5 w-5" /> Auditoria de Problemas Operacionais
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {island.warnings.map((w, idx) => (
                <div key={idx} className="flex gap-3 items-start p-3.5 rounded-xl border border-red-500/10 bg-red-500/5">
                  <span className="h-2 w-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-foreground leading-relaxed">{w}</p>
                    <span className="text-[10px] text-muted-foreground mt-1 block">Prioridade: Alta · Status: Pendente</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer navigation */}
        <div className="flex justify-center pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para Ilhas
          </Link>
        </div>
      </main>
    </div>
  );
}
