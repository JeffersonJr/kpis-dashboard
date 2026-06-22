import { o as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { u as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { D as Moon, E as Palette, F as Globe, G as ChevronRight, L as Database, a as Users, et as Bell, g as Shield, it as ArrowLeft, m as SlidersVertical, q as Check } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/configuracoes-DBLyt_dF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Toggle({ checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		onClick: onChange,
		className: cn("relative inline-flex h-6 w-10 items-center rounded-full transition-colors duration-200", checked ? "bg-primary" : "bg-secondary"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200", checked ? "translate-x-5" : "translate-x-1") })
	});
}
function SettingRow({ icon: Icon, label, description, children, iconColor = "text-primary", iconBg = "bg-primary/10" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-4 py-4 border-b border-border/60 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("flex h-9 w-9 items-center justify-center rounded-xl", iconBg),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: cn("h-4.5 w-4.5", iconColor),
					style: {
						height: "1.1rem",
						width: "1.1rem"
					}
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-foreground",
				children: label
			}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: description
			})] })]
		}), children]
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: {
			opacity: 0,
			y: 16
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: {
			duration: .35,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		className: "rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "font-display text-sm font-bold uppercase tracking-wider text-muted-foreground/80 mb-1",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children })]
	});
}
function ConfiguracoesPage() {
	const [darkMode, setDarkMode] = (0, import_react.useState)(() => document.documentElement.classList.contains("dark"));
	const [notifications, setNotifications] = (0, import_react.useState)(true);
	const [emailAlerts, setEmailAlerts] = (0, import_react.useState)(false);
	const [soundAlerts, setSoundAlerts] = (0, import_react.useState)(true);
	const [compactMode, setCompactMode] = (0, import_react.useState)(false);
	const [autoRefresh, setAutoRefresh] = (0, import_react.useState)(true);
	const [language, setLanguage] = (0, import_react.useState)("pt-BR");
	const [theme, setTheme] = (0, import_react.useState)("ocean");
	const handleDarkMode = () => {
		const next = !darkMode;
		setDarkMode(next);
		if (next) document.documentElement.classList.add("dark");
		else document.documentElement.classList.remove("dark");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-4xl items-center gap-4 px-4 py-3 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Voltar"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-base font-bold text-foreground",
					children: "Configurações"
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Aparência",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
							icon: Moon,
							label: "Modo Escuro",
							description: "Alternar entre tema claro e escuro",
							iconBg: "bg-slate-100 dark:bg-slate-800",
							iconColor: "text-slate-600 dark:text-slate-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								checked: darkMode,
								onChange: handleDarkMode
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
							icon: SlidersVertical,
							label: "Modo Compacto",
							description: "Reduz espaçamento para exibir mais informações",
							iconBg: "bg-indigo-50 dark:bg-indigo-950/30",
							iconColor: "text-indigo-600",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								checked: compactMode,
								onChange: () => setCompactMode((p) => !p)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
							icon: Palette,
							label: "Tema de Cores",
							description: "Escolha a paleta de cores do sistema",
							iconBg: "bg-purple-50 dark:bg-purple-950/30",
							iconColor: "text-purple-600",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-2",
								children: [
									{
										id: "ocean",
										label: "Ocean",
										color: "bg-[oklch(0.56_0.11_232)]"
									},
									{
										id: "forest",
										label: "Forest",
										color: "bg-emerald-600"
									},
									{
										id: "sunset",
										label: "Sunset",
										color: "bg-orange-500"
									},
									{
										id: "violet",
										label: "Violet",
										color: "bg-violet-600"
									}
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setTheme(t.id),
									title: t.label,
									className: cn("relative h-7 w-7 rounded-full transition-transform hover:scale-110", t.color, theme === t.id ? "ring-2 ring-offset-2 ring-foreground/40 scale-110" : ""),
									children: theme === t.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "absolute inset-0 m-auto h-3.5 w-3.5 text-white" })
								}, t.id))
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Notificações",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
							icon: Bell,
							label: "Notificações no app",
							description: "Receba alertas em tempo real no painel",
							iconBg: "bg-amber-50 dark:bg-amber-950/30",
							iconColor: "text-amber-600",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								checked: notifications,
								onChange: () => setNotifications((p) => !p)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
							icon: Bell,
							label: "Alertas por e-mail",
							description: "Resumo diário enviado ao seu e-mail",
							iconBg: "bg-blue-50 dark:bg-blue-950/30",
							iconColor: "text-blue-600",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								checked: emailAlerts,
								onChange: () => setEmailAlerts((p) => !p)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
							icon: Bell,
							label: "Sons de alerta",
							description: "Reproduzir som ao receber notificações críticas",
							iconBg: "bg-red-50 dark:bg-red-950/30",
							iconColor: "text-red-500",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								checked: soundAlerts,
								onChange: () => setSoundAlerts((p) => !p)
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					title: "Sistema",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
						icon: Database,
						label: "Atualização automática",
						description: "Recarrega os dados a cada 5 minutos",
						iconBg: "bg-emerald-50 dark:bg-emerald-950/30",
						iconColor: "text-emerald-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							checked: autoRefresh,
							onChange: () => setAutoRefresh((p) => !p)
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
						icon: Globe,
						label: "Idioma",
						description: "Idioma de exibição do painel",
						iconBg: "bg-sky-50 dark:bg-sky-950/30",
						iconColor: "text-sky-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: language,
							onChange: (e) => setLanguage(e.target.value),
							className: "rounded-xl border border-border bg-secondary/40 px-3 py-1.5 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "pt-BR",
									children: "Português (BR)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "en-US",
									children: "English (US)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "es-ES",
									children: "Español"
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					title: "Segurança e Privacidade",
					children: [
						{
							icon: Shield,
							label: "Alterar senha",
							desc: "Última alteração há 30 dias",
							iconBg: "bg-teal-50 dark:bg-teal-950/30",
							iconColor: "text-teal-600"
						},
						{
							icon: Shield,
							label: "Autenticação em dois fatores",
							desc: "Adicione uma camada extra de segurança",
							iconBg: "bg-green-50 dark:bg-green-950/30",
							iconColor: "text-green-600"
						},
						{
							icon: Users,
							label: "Sessões ativas",
							desc: "1 sessão ativa — Chrome, Mac",
							iconBg: "bg-orange-50 dark:bg-orange-950/30",
							iconColor: "text-orange-600"
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "w-full text-left",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingRow, {
							icon: item.icon,
							label: item.label,
							description: item.desc,
							iconBg: item.iconBg,
							iconColor: item.iconColor,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
						})
					}, item.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 16
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: .35,
						delay: .1,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					className: "rounded-2xl border border-critical/20 bg-critical-soft p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-bold uppercase tracking-wider text-critical/80 mb-3",
						children: "Zona Perigosa"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "rounded-xl border border-critical/30 bg-card px-4 py-2.5 text-sm font-semibold text-critical hover:bg-critical-soft transition-colors",
						children: "Solicitar exclusão de conta"
					})]
				})
			]
		})]
	});
}
//#endregion
export { ConfiguracoesPage as component };
