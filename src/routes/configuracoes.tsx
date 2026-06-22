import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  Moon,
  Globe,
  Shield,
  Palette,
  Database,
  Users,
  ChevronRight,
  Check,
  Sliders,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/configuracoes")({
  head: () => ({
    meta: [{ title: "Configurações — Cérebro do CRM" }],
  }),
  component: ConfiguracoesPage,
});

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={cn(
        "relative inline-flex h-6 w-10 items-center rounded-full transition-colors duration-200",
        checked ? "bg-primary" : "bg-secondary"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200",
          checked ? "translate-x-5" : "translate-x-1"
        )}
      />
    </button>
  );
}

function SettingRow({
  icon: Icon,
  label,
  description,
  children,
  iconColor = "text-primary",
  iconBg = "bg-primary/10",
}: {
  icon: React.ElementType;
  label: string;
  description?: string;
  children?: React.ReactNode;
  iconColor?: string;
  iconBg?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-border/60 last:border-0">
      <div className="flex items-center gap-3">
        <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", iconBg)}>
          <Icon className={cn("h-4.5 w-4.5", iconColor)} style={{ height: "1.1rem", width: "1.1rem" }} />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{label}</p>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]"
    >
      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground/80 mb-1">{title}</h3>
      <div>{children}</div>
    </motion.div>
  );
}

function ConfiguracoesPage() {
  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [compactMode, setCompactMode] = useState(() =>
    document.documentElement.classList.contains("compact")
  );
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [language, setLanguage] = useState("pt-BR");
  const [theme, setTheme] = useState("ocean");

  const handleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleCompactMode = () => {
    const next = !compactMode;
    setCompactMode(next);
    if (next) {
      document.documentElement.classList.add("compact");
    } else {
      document.documentElement.classList.remove("compact");
    }
  };

  const themes = [
    { id: "ocean", label: "Ocean", color: "bg-[oklch(0.56_0.11_232)]" },
    { id: "forest", label: "Forest", color: "bg-emerald-600" },
    { id: "sunset", label: "Sunset", color: "bg-orange-500" },
    { id: "violet", label: "Violet", color: "bg-violet-600" },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
          <h1 className="font-display text-base font-bold text-foreground">Configurações</h1>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-5">
        {/* Aparência */}
        <Section title="Aparência">
          <SettingRow icon={Moon} label="Modo Escuro" description="Alternar entre tema claro e escuro" iconBg="bg-slate-100 dark:bg-slate-800" iconColor="text-slate-600 dark:text-slate-300">
            <Toggle checked={darkMode} onChange={handleDarkMode} />
          </SettingRow>
          <SettingRow icon={Sliders} label="Modo Compacto" description="Reduz espaçamento para exibir mais informações" iconBg="bg-indigo-50 dark:bg-indigo-950/30" iconColor="text-indigo-600">
            <Toggle checked={compactMode} onChange={handleCompactMode} />
          </SettingRow>
          <SettingRow icon={Palette} label="Tema de Cores" description="Escolha a paleta de cores do sistema" iconBg="bg-purple-50 dark:bg-purple-950/30" iconColor="text-purple-600">
            <div className="flex gap-2">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  title={t.label}
                  className={cn(
                    "relative h-7 w-7 rounded-full transition-transform hover:scale-110",
                    t.color,
                    theme === t.id ? "ring-2 ring-offset-2 ring-foreground/40 scale-110" : ""
                  )}
                >
                  {theme === t.id && (
                    <Check className="absolute inset-0 m-auto h-3.5 w-3.5 text-white" />
                  )}
                </button>
              ))}
            </div>
          </SettingRow>
        </Section>

        {/* Notificações */}
        <Section title="Notificações">
          <SettingRow icon={Bell} label="Notificações no app" description="Receba alertas em tempo real no painel" iconBg="bg-amber-50 dark:bg-amber-950/30" iconColor="text-amber-600">
            <Toggle checked={notifications} onChange={() => setNotifications((p) => !p)} />
          </SettingRow>
          <SettingRow icon={Bell} label="Alertas por e-mail" description="Resumo diário enviado ao seu e-mail" iconBg="bg-blue-50 dark:bg-blue-950/30" iconColor="text-blue-600">
            <Toggle checked={emailAlerts} onChange={() => setEmailAlerts((p) => !p)} />
          </SettingRow>
          <SettingRow icon={Bell} label="Sons de alerta" description="Reproduzir som ao receber notificações críticas" iconBg="bg-red-50 dark:bg-red-950/30" iconColor="text-red-500">
            <Toggle checked={soundAlerts} onChange={() => setSoundAlerts((p) => !p)} />
          </SettingRow>
        </Section>

        {/* Sistema */}
        <Section title="Sistema">
          <SettingRow icon={Database} label="Atualização automática" description="Recarrega os dados a cada 5 minutos" iconBg="bg-emerald-50 dark:bg-emerald-950/30" iconColor="text-emerald-600">
            <Toggle checked={autoRefresh} onChange={() => setAutoRefresh((p) => !p)} />
          </SettingRow>
          <SettingRow icon={Globe} label="Idioma" description="Idioma de exibição do painel" iconBg="bg-sky-50 dark:bg-sky-950/30" iconColor="text-sky-600">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-xl border border-border bg-secondary/40 px-3 py-1.5 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="pt-BR">Português (BR)</option>
              <option value="en-US">English (US)</option>
              <option value="es-ES">Español</option>
            </select>
          </SettingRow>
        </Section>

        {/* Segurança */}
        <Section title="Segurança e Privacidade">
          {[
            { icon: Shield, label: "Alterar senha", desc: "Última alteração há 30 dias", iconBg: "bg-teal-50 dark:bg-teal-950/30", iconColor: "text-teal-600" },
            { icon: Shield, label: "Autenticação em dois fatores", desc: "Adicione uma camada extra de segurança", iconBg: "bg-green-50 dark:bg-green-950/30", iconColor: "text-green-600" },
            { icon: Users, label: "Sessões ativas", desc: "1 sessão ativa — Chrome, Mac", iconBg: "bg-orange-50 dark:bg-orange-950/30", iconColor: "text-orange-600" },
          ].map((item) => (
            <button key={item.label} className="w-full text-left">
              <SettingRow icon={item.icon} label={item.label} description={item.desc} iconBg={item.iconBg} iconColor={item.iconColor}>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </SettingRow>
            </button>
          ))}
        </Section>

        {/* Danger zone */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-critical/20 bg-critical-soft p-5"
        >
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-critical/80 mb-3">Zona Perigosa</h3>
          <button className="rounded-xl border border-critical/30 bg-card px-4 py-2.5 text-sm font-semibold text-critical hover:bg-critical-soft transition-colors">
            Solicitar exclusão de conta
          </button>
        </motion.div>
      </main>
    </div>
  );
}
