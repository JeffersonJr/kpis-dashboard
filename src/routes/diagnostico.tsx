import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Activity,
  CheckCircle,
  AlertCircle,
  XCircle,
  FileText,
  Clock,
  TrendingUp,
  Brain,
  Share2,
} from "lucide-react";
import { islands } from "@/data/islands";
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
  Cell,
} from "recharts";

export const Route = createFileRoute("/diagnostico")({
  head: () => ({
    meta: [
      { title: "Diagnóstico Completo — Cérebro do CRM" },
      {
        name: "description",
        content: "Relatório operacional detalhado e plano de ação gerado pela Inteligência Artificial Albert.",
      },
    ],
  }),
  component: DiagnosticoPage,
});

const healthHistoryData = [
  { name: "01/Mai", saude: 79 },
  { name: "05/Mai", saude: 81 },
  { name: "10/Mai", saude: 80 },
  { name: "15/Mai", saude: 83 },
  { name: "20/Mai", saude: 84 },
  { name: "25/Mai", saude: 86 },
  { name: "31/Mai", saude: 87 },
];

const albertRecommendations = [
  {
    id: 1,
    island: "Jornada do Cliente",
    level: "critico",
    title: "Responder Leads Pendentes",
    desc: "Existem 8 leads qualificados sem primeiro contato há mais de 6 horas. Recomenda-se redistribuir esses contatos imediatamente para corretores de plantão.",
  },
  {
    id: 2,
    island: "Redes Sociais",
    level: "atencao",
    title: "Otimizar tempo de resposta",
    desc: "O engajamento e alcance caíram 12%. Responder a comentários no Instagram nas primeiras 2h aumenta a relevância orgânica do algoritmo.",
  },
  {
    id: 3,
    island: "Captação de Imóveis",
    level: "saudavel",
    title: "Fotos Profissionais",
    desc: "Apesar de saudável, temos 12 captações exclusivas sem fotos de alta qualidade. Agendar o fotógrafo da imobiliária para essas listagens.",
  },
  {
    id: 4,
    island: "Contratos e Propostas",
    level: "saudavel",
    title: "Prazo Jurídico",
    desc: "O tempo médio de análise do contrato jurídico aumentou para 48h. Automatizar a validação inicial de documentos via IA para reduzir para 24h.",
  },
];

function DiagnosticoPage() {
  const attentionIslands = islands.filter((i) => i.status === "atencao" || i.status === "critico");
  const healthyIslands = islands.filter((i) => i.status === "saudavel");

  const barData = islands.map((i) => ({
    name: i.name.split(" ")[0], // Short name
    saude: i.health,
    color: i.status === "saudavel" ? "#10b981" : i.status === "atencao" ? "#f59e0b" : "#ef4444",
  }));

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
          <div>
            <h1 className="font-display text-lg font-bold text-foreground">
              Diagnóstico Operacional Completo
            </h1>
            <p className="text-xs text-muted-foreground">
              Visão consolidada da operação imobiliária por Albert
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 space-y-8">
        {/* Row 1: Global Health Stat Card & Overview */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Saúde da Operação</span>
              <Activity className="h-5 w-5 text-healthy" />
            </div>
            <div className="mt-4">
              <span className="font-display text-5xl font-extrabold text-foreground">87%</span>
              <span className="ml-2 inline-flex items-center gap-0.5 text-xs font-semibold text-healthy bg-healthy-soft px-1.5 py-0.5 rounded-full">
                <TrendingUp className="h-3 w-3" /> +2%
              </span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Sua operação melhorou gradativamente nos últimos 30 dias.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Ilhas Operacionais</span>
              <CheckCircle className="h-5 w-5 text-healthy" />
            </div>
            <div className="mt-4 flex gap-4 items-baseline">
              <span className="font-display text-4xl font-bold text-foreground">
                {healthyIslands.length}
              </span>
              <span className="text-xs text-muted-foreground">Saudáveis</span>
              <span className="font-display text-4xl font-bold text-warning">
                {attentionIslands.length}
              </span>
              <span className="text-xs text-muted-foreground">Atenção</span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Apenas {attentionIslands.length} ilhas exigem atenção ativa da gerência.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Alertas Pendentes</span>
              <AlertCircle className="h-5 w-5 text-warning" />
            </div>
            <div className="mt-4">
              <span className="font-display text-5xl font-extrabold text-foreground">3</span>
              <span className="ml-2 text-xs text-muted-foreground">Ações urgentes</span>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Albert priorizou as tarefas para sua equipe hoje.
            </p>
          </motion.div>
        </div>

        {/* Row 2: Charts Area */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Chart 1: Evolution */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
            <h3 className="mb-4 font-display text-sm font-bold text-foreground">Evolução da Saúde Operacional (30d)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={healthHistoryData}>
                  <defs>
                    <linearGradient id="saude-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" />
                  <YAxis domain={[60, 100]} fontSize={11} stroke="#94a3b8" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="saude"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#saude-gradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Islands Comparison */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
            <h3 className="mb-4 font-display text-sm font-bold text-foreground">Saúde por Ilha (%)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} stroke="#94a3b8" />
                  <YAxis domain={[0, 100]} fontSize={11} stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="saude" radius={[4, 4, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Row 3: Recommendations & Warnings */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Albert Recommendations */}
          <div className="col-span-1 lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] space-y-4">
            <div className="flex items-center gap-2 border-b border-border/80 pb-3">
              <Brain className="h-5 w-5 text-primary" />
              <h3 className="font-display text-sm font-bold text-foreground">
                Plano de Ação Sugerido por Albert
              </h3>
            </div>

            <div className="space-y-4 divide-y divide-border">
              {albertRecommendations.map((rec) => (
                <div key={rec.id} className="pt-3 first:pt-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary">{rec.island}</span>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        rec.level === "critico"
                          ? "bg-critical-soft text-critical"
                          : rec.level === "atencao"
                            ? "bg-warning-soft text-warning"
                            : "bg-healthy-soft text-healthy"
                      }`}
                    >
                      {rec.level === "critico" ? "Crítico" : rec.level === "atencao" ? "Atenção" : "Informativo"}
                    </span>
                  </div>
                  <h4 className="mt-1 font-semibold text-sm text-foreground">{rec.title}</h4>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Warnings List */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] space-y-4">
            <div className="flex items-center gap-2 border-b border-border/80 pb-3">
              <AlertCircle className="h-5 w-5 text-warning" />
              <h3 className="font-display text-sm font-bold text-foreground">Pontos de Atenção</h3>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[300px] pr-2">
              {islands
                .filter((i) => i.warnings && i.warnings.length > 0)
                .flatMap((i) =>
                  (i.warnings || []).map((w, idx) => ({
                    islandName: i.name,
                    status: i.status,
                    warning: w,
                    key: `${i.id}-${idx}`,
                  }))
                )
                .map((item) => (
                  <div key={item.key} className="flex gap-2.5 items-start p-2 rounded-xl bg-secondary/50 border border-border/30">
                    {item.status === "critico" ? (
                      <XCircle className="h-4 w-4 text-critical shrink-0 mt-0.5" />
                    ) : item.status === "atencao" ? (
                      <AlertCircle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-healthy shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase">{item.islandName}</p>
                      <p className="text-xs text-foreground mt-0.5 font-medium leading-relaxed">{item.warning}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
