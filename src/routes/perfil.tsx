import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Building2,
  Shield,
  Camera,
  Edit3,
  Award,
  TrendingUp,
  Target,
  Clock,
} from "lucide-react";

export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [{ title: "Meu Perfil — Cérebro do CRM" }],
  }),
  component: PerfilPage,
});

const stats = [
  { label: "Negócios fechados", value: "47", icon: Target, color: "text-healthy", bg: "bg-healthy-soft" },
  { label: "Ticket médio", value: "R$ 1,2M", icon: TrendingUp, color: "text-primary", bg: "bg-primary/10" },
  { label: "Tempo na empresa", value: "3 anos", icon: Clock, color: "text-warning", bg: "bg-warning-soft" },
  { label: "Ranking", value: "#2", icon: Award, color: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-950/30" },
];

const recentActivity = [
  { action: "Fechou proposta", detail: "Apto. 204 — Jardins", time: "há 2h", color: "bg-healthy" },
  { action: "Adicionou lead", detail: "Carlos Mendes — WhatsApp", time: "há 5h", color: "bg-primary" },
  { action: "Atualizou captação", detail: "Casa Alphaville — R$ 2,8M", time: "Ontem", color: "bg-warning" },
  { action: "Tour guiado concluído", detail: "Explorou novos recursos", time: "2 dias atrás", color: "bg-healthy" },
];

function PerfilPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
          <h1 className="font-display text-base font-bold text-foreground">Meu Perfil</h1>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* Left — Avatar & Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {/* Avatar card */}
            <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-[var(--shadow-soft)]">
              <div className="relative inline-block">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-4xl font-bold text-primary-foreground shadow-[var(--shadow-island)]">
                  J
                </div>
                <button className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-card border-2 border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors shadow-sm">
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-foreground">Johan Silva</h2>
              <p className="text-sm text-muted-foreground">Gestor de Operações</p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-healthy-soft px-3 py-1 text-xs font-semibold text-healthy">
                <span className="h-1.5 w-1.5 rounded-full bg-healthy animate-pulse" />
                Ativo
              </div>

              <div className="mt-5 border-t border-border pt-4 space-y-3 text-left">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <span className="truncate">johan@crmcerebro.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <span>(11) 99999-0000</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4 text-primary shrink-0" />
                  <span>Unidade Jardins</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4 text-primary shrink-0" />
                  <span>Gestor / Admin</span>
                </div>
              </div>

              <button className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95">
                <Edit3 className="h-4 w-4" />
                Editar Perfil
              </button>
            </div>

            {/* Permissions card */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
              <h3 className="font-display text-sm font-semibold text-foreground">Permissões</h3>
              <div className="mt-3 space-y-2">
                {["Dashboard completo", "Exportar relatórios", "Gerenciar equipes", "Configurações do sistema"].map((p) => (
                  <div key={p} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-healthy shrink-0" />
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Stats & Activity */}
          <div className="space-y-6">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <p className="mt-3 font-display text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Personal info form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-sm font-semibold text-foreground">Informações Pessoais</h3>
                <button className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors">
                  <Edit3 className="h-3.5 w-3.5" />
                  Editar
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Nome completo", value: "Johan Silva" },
                  { label: "Cargo", value: "Gestor de Operações" },
                  { label: "E-mail", value: "johan@crmcerebro.com" },
                  { label: "Telefone", value: "(11) 99999-0000" },
                  { label: "Unidade", value: "Unidade Jardins" },
                  { label: "Equipe", value: "Equipe Alpha" },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-1">
                      {field.label}
                    </label>
                    <div className="rounded-xl border border-border bg-secondary/40 px-3 py-2.5 text-sm text-foreground">
                      {field.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent activity */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
            >
              <h3 className="font-display text-sm font-semibold text-foreground mb-4">Atividade Recente</h3>
              <div className="space-y-4">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${item.color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{item.action}</p>
                      <p className="text-xs text-muted-foreground truncate">{item.detail}</p>
                    </div>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{item.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
