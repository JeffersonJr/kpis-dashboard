import { o as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { u as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as AnimatePresence, t as motion } from "../_libs/framer-motion.mjs";
import { $ as Bot, B as CircleQuestionMark, C as RotateCcw, D as Moon, G as ChevronRight, K as ChevronDown, M as LogOut, O as Mic, P as Lightbulb, R as Clock, V as CircleCheck, W as ChevronUp, X as Calendar, _ as ShieldAlert, at as ArrowDownRight, b as Send, d as Sun, et as Bell, h as SlidersHorizontal, i as Volume2, k as MicOff, l as Trash2, nt as ArrowUpRight, o as User, p as Sparkles, q as Check, r as VolumeX, rt as ArrowRight, s as TriangleAlert, t as X, x as Search, y as Settings } from "../_libs/lucide-react.mjs";
import { i as statusLabel, r as overview, t as getFilteredIslands } from "./islands-DY4h3H0t.mjs";
import { t as IslandIcon } from "./IslandIcon-BpbvIDC2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-FusNdxDm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var statusDot = {
	saudavel: "bg-healthy",
	atencao: "bg-warning",
	critico: "bg-critical"
};
var statusBadge = {
	saudavel: "bg-healthy-soft text-healthy",
	atencao: "bg-warning-soft text-warning",
	critico: "bg-critical-soft text-critical"
};
var islandStyles = {
	captacao: {
		borderAccent: "bg-gradient-to-r from-amber-400 to-orange-500",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(245, 158, 11, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(245, 158, 11, 0.18)",
		iconBg: "bg-amber-50 dark:bg-amber-950/20",
		accentColor: "#f59e0b"
	},
	redes: {
		borderAccent: "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(236, 72, 153, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(236, 72, 153, 0.18)",
		iconBg: "bg-purple-50 dark:bg-purple-950/20",
		accentColor: "#ec4899"
	},
	anuncios: {
		borderAccent: "bg-gradient-to-r from-purple-500 to-violet-600",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(139, 92, 246, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(139, 92, 246, 0.18)",
		iconBg: "bg-violet-50 dark:bg-violet-950/20",
		accentColor: "#8b5cf6"
	},
	pessoas: {
		borderAccent: "bg-gradient-to-r from-teal-500 to-emerald-500",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(13, 148, 136, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(13, 148, 136, 0.18)",
		iconBg: "bg-teal-50 dark:bg-teal-950/20",
		accentColor: "#0d9488"
	},
	jornada: {
		borderAccent: "bg-gradient-to-r from-cyan-500 to-blue-500",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(6, 182, 212, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(6, 182, 212, 0.18)",
		iconBg: "bg-cyan-50 dark:bg-cyan-950/20",
		accentColor: "#06b6d4"
	},
	financeiro: {
		borderAccent: "bg-gradient-to-r from-emerald-500 to-green-600",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(16, 185, 129, 0.18)",
		iconBg: "bg-emerald-50 dark:bg-emerald-950/20",
		accentColor: "#10b981"
	},
	mercado: {
		borderAccent: "bg-gradient-to-r from-indigo-500 to-blue-600",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(99, 102, 241, 0.18)",
		iconBg: "bg-indigo-50 dark:bg-indigo-950/20",
		accentColor: "#6366f1"
	},
	qualidade: {
		borderAccent: "bg-gradient-to-r from-yellow-500 to-amber-500",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(234, 179, 8, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(234, 179, 8, 0.18)",
		iconBg: "bg-yellow-50 dark:bg-yellow-950/20",
		accentColor: "#eab308"
	},
	contratos: {
		borderAccent: "bg-gradient-to-r from-rose-500 to-red-500",
		bgGlow: "radial-gradient(circle at 10% 20%, rgba(244, 63, 94, 0.06) 0%, transparent 70%)",
		shadowColor: "rgba(244, 63, 94, 0.18)",
		iconBg: "bg-rose-50 dark:bg-rose-950/20",
		accentColor: "#f43f5e"
	}
};
function IslandCard({ island, selected, dimmed, onSelect }) {
	const positive = island.trend >= 0;
	const style = islandStyles[island.id] || islandStyles.captacao;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
		type: "button",
		onClick: onSelect,
		"aria-pressed": selected,
		initial: false,
		animate: {
			y: selected ? -8 : 0,
			opacity: dimmed ? .55 : 1,
			scale: dimmed ? .975 : 1,
			boxShadow: selected ? `0 24px 40px -12px ${style.shadowColor}, 0 0 0 2px ${style.accentColor}22` : "0 4px 16px -8px rgba(0,0,0,0.08)"
		},
		whileHover: {
			y: dimmed ? 0 : -7,
			scale: dimmed ? .975 : 1.015,
			boxShadow: `0 20px 36px -12px ${style.shadowColor}`
		},
		whileTap: { scale: .97 },
		transition: {
			type: "spring",
			stiffness: 340,
			damping: 28
		},
		style: { backgroundImage: style.bgGlow },
		className: cn("group relative flex w-full flex-col rounded-2xl border bg-card p-5 text-left overflow-hidden cursor-pointer", "transition-colors duration-200", selected ? "border-primary/50 ring-2 ring-primary/15" : "border-border hover:border-primary/25"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("absolute top-0 left-0 right-0 h-[3px]", style.borderAccent) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "island-base",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 w-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					animate: selected ? {
						scale: 1.12,
						rotate: -3
					} : {
						scale: 1,
						rotate: 0
					},
					whileHover: {
						scale: 1.15,
						rotate: -4
					},
					transition: {
						type: "spring",
						stiffness: 400,
						damping: 22
					},
					className: cn("flex h-11 w-fit shrink-0 items-center justify-center rounded-xl p-2 transition-colors duration-300", selected ? "bg-primary/10" : style.iconBg),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslandIcon, {
						id: island.id,
						isHovered: selected,
						className: "h-6 w-6"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
					animate: { scale: 1 },
					whileHover: { scale: 1.08 },
					transition: {
						type: "spring",
						stiffness: 400,
						damping: 22
					},
					className: cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold", positive ? "bg-healthy-soft text-healthy" : "bg-critical-soft text-critical"),
					children: [
						positive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, { className: "h-3 w-3" }),
						Math.abs(island.trend),
						"%"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80",
				children: island.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
				animate: { x: selected ? 3 : 0 },
				className: "mt-1 font-display text-2xl font-bold leading-tight text-foreground",
				children: island.value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: island.unit
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 h-1.5 rounded-full bg-secondary/80 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: { width: 0 },
					animate: { width: `${island.health}%` },
					transition: {
						duration: .9,
						ease: [
							.22,
							1,
							.36,
							1
						],
						delay: .1
					},
					className: cn("h-full rounded-full", island.health >= 90 ? "bg-healthy" : island.health >= 60 ? "bg-warning" : "bg-critical")
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-2 w-2 rounded-full animate-pulse", statusDot[island.status]) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: cn("rounded-md px-2 py-0.5 text-xs font-semibold", statusBadge[island.status]),
						children: [
							statusLabel[island.status],
							" · ",
							island.health,
							"%"
						]
					}),
					island.warnings && island.warnings.length > 0 && !selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
						initial: { scale: 0 },
						animate: { scale: 1 },
						className: "ml-auto flex items-center gap-1 text-[10px] font-semibold text-warning/80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-warning animate-pulse" }),
							island.warnings.length,
							" ponto",
							island.warnings.length > 1 ? "s" : ""
						]
					})
				]
			})
		]
	});
}
function Sparkline({ data, className, stroke = "currentColor", width = 120, height = 36 }) {
	if (data.length < 2) return null;
	const min = Math.min(...data);
	const range = Math.max(...data) - min || 1;
	const stepX = width / (data.length - 1);
	const points = data.map((v, i) => {
		return [i * stepX, height - (v - min) / range * (height - 4) - 2];
	});
	const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
	const area = `${line} ${width},${height} 0,${height}`;
	const gradId = `spark-${Math.round(points[0][1] * 1e3)}-${data.length}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: `0 0 ${width} ${height}`,
		className,
		preserveAspectRatio: "none",
		role: "img",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id: gradId,
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0%",
					stopColor: stroke,
					stopOpacity: "0.22"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "100%",
					stopColor: stroke,
					stopOpacity: "0"
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: area,
				fill: `url(#${gradId})`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
				points: line,
				fill: "none",
				stroke,
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: points[points.length - 1][0],
				cy: points[points.length - 1][1],
				r: "2.6",
				fill: stroke
			})
		]
	});
}
var statusStyles = {
	saudavel: {
		dot: "bg-healthy",
		text: "text-healthy",
		soft: "bg-healthy-soft",
		border: "border-healthy/20"
	},
	atencao: {
		dot: "bg-warning",
		text: "text-warning",
		soft: "bg-warning-soft",
		border: "border-warning/20"
	},
	critico: {
		dot: "bg-critical",
		text: "text-critical",
		soft: "bg-critical-soft",
		border: "border-critical/20"
	}
};
var strokeByStatus = {
	saudavel: "var(--color-healthy)",
	atencao: "var(--color-warning)",
	critico: "var(--color-critical)"
};
var islandBgs = {
	captacao: "bg-amber-50 dark:bg-amber-950/20",
	redes: "bg-purple-50 dark:bg-purple-950/20",
	anuncios: "bg-violet-50 dark:bg-violet-950/20",
	pessoas: "bg-teal-50 dark:bg-teal-950/20",
	jornada: "bg-cyan-50 dark:bg-cyan-950/20",
	financeiro: "bg-emerald-50 dark:bg-emerald-950/20",
	mercado: "bg-indigo-50 dark:bg-indigo-950/20",
	qualidade: "bg-yellow-50 dark:bg-yellow-950/20",
	contratos: "bg-rose-50 dark:bg-rose-950/20"
};
function ConformanceItem({ warning, suggestion, index }) {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: {
			opacity: 0,
			x: 12
		},
		animate: {
			opacity: 1,
			x: 0
		},
		transition: {
			delay: index * .06,
			duration: .3,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		className: "rounded-xl border border-warning/20 bg-warning-soft/40 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => setExpanded((v) => !v),
			className: "w-full flex items-start gap-2.5 p-3 text-left hover:bg-warning-soft/60 transition-colors",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-warning shrink-0 mt-0.5" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "flex-1 text-xs font-semibold text-foreground leading-relaxed",
					children: warning
				}),
				suggestion ? expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" }) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			initial: false,
			children: expanded && suggestion && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					height: 0,
					opacity: 0
				},
				animate: {
					height: "auto",
					opacity: 1
				},
				exit: {
					height: 0,
					opacity: 0
				},
				transition: {
					duration: .22,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				className: "overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5 border-t border-warning/15 bg-healthy-soft/40 px-3 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4 text-healthy shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-wider text-healthy/80 mb-0.5",
						children: "Sugestão de correção"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-foreground/90 leading-relaxed",
						children: suggestion
					})] })]
				})
			}, "suggestion")
		})]
	});
}
function DetailPanel({ island, onClose }) {
	if (!island) return null;
	const s = statusStyles[island.status];
	const iconBg = islandBgs[island.id] || "bg-secondary";
	const hasWarnings = island.warnings && island.warnings.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatePresence, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		onClick: onClose,
		className: "fixed inset-0 z-40 bg-background/40 backdrop-blur-sm"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: { x: "100%" },
		animate: { x: 0 },
		exit: { x: "100%" },
		transition: {
			type: "spring",
			stiffness: 300,
			damping: 30
		},
		className: "fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-[var(--shadow-float)] overflow-y-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border/60 px-5 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("flex h-11 w-fit items-center justify-center rounded-xl p-2", iconBg),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslandIcon, {
								id: island.id,
								className: "h-6 w-6"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-bold uppercase tracking-wider text-primary",
							children: "Ilha selecionada"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold leading-tight text-foreground",
							children: island.name
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Fechar detalhes",
						className: "rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 px-5 py-5 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl font-bold leading-none text-foreground",
							children: island.value
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: island.unit
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkline, {
							data: island.spark,
							stroke: strokeByStatus[island.status],
							className: "h-10 w-28 shrink-0"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", s.soft, s.text),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-2 w-2 rounded-full animate-pulse", s.dot) }),
								statusLabel[island.status],
								" · ",
								island.health,
								"%"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("inline-flex items-center gap-1 text-xs font-semibold", island.trend >= 0 ? "text-healthy" : "text-critical"),
							children: [
								island.trend >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, { className: "h-3.5 w-3.5" }),
								Math.abs(island.trend),
								"% vs mês anterior"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-[10px] font-semibold text-muted-foreground mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saúde geral" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: s.text,
								children: [island.health, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 rounded-full bg-secondary overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: { width: 0 },
								animate: { width: `${island.health}%` },
								transition: {
									duration: .8,
									ease: [
										.22,
										1,
										.36,
										1
									]
								},
								className: cn("h-full rounded-full", island.health >= 90 ? "bg-healthy" : island.health >= 60 ? "bg-warning" : "bg-critical")
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-[9px] text-muted-foreground/60 mt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Alerta <60%" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Atenção 60–89%" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saudável ≥90%" })
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-secondary/60 px-4 py-3 flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-base shrink-0 mt-0.5",
							children: "💡"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-0.5",
							children: "Insight"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-foreground/90",
							children: island.insight
						})] })]
					}),
					hasWarnings && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 text-warning" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] font-bold uppercase tracking-wider text-foreground",
								children: [
									"Não conformidades (",
									island.warnings.length,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-auto text-[10px] text-muted-foreground italic flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3 w-3" }), "Toque para ver sugestão"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2",
						children: island.warnings.map((w, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConformanceItem, {
							index: idx,
							warning: w,
							suggestion: island.suggestions?.[idx]
						}, idx))
					})] }),
					!hasWarnings && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-xl bg-healthy-soft/60 border border-healthy/20 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-healthy shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-healthy",
							children: "Nenhuma não conformidade detectada — tudo em ordem! ✅"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-2",
						children: "Indicadores principais"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-border rounded-xl border border-border overflow-hidden",
						children: island.metrics.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-4 py-3 bg-card hover:bg-secondary/30 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: m.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-bold text-foreground",
									children: m.value
								}), m.trend !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: cn("inline-flex items-center gap-0.5 text-xs font-semibold rounded-full px-1.5 py-0.5", m.trend >= 0 ? "bg-healthy-soft text-healthy" : "bg-critical-soft text-critical"),
									children: [
										m.trend >= 0 ? "+" : "",
										m.trend,
										"%"
									]
								})]
							})]
						}, m.label))
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sticky bottom-0 bg-card/95 backdrop-blur-sm border-t border-border/60 px-5 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/ilha/$id",
					params: { id: island.id },
					onClick: onClose,
					className: "flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95 shadow-[var(--shadow-soft)]",
					children: ["Ver Análise Completa", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})
			})
		]
	})] });
}
function HealthRing({ value, size = 132, stroke = 12 }) {
	const radius = (size - stroke) / 2;
	const circumference = 2 * Math.PI * radius;
	const offset = circumference - value / 100 * circumference;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative inline-flex items-center justify-center",
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: size,
			height: size,
			className: "-rotate-90",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: "var(--color-muted)",
				strokeWidth: stroke
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: "var(--color-healthy)",
				strokeWidth: stroke,
				strokeLinecap: "round",
				strokeDasharray: circumference,
				strokeDashoffset: offset,
				style: { transition: "stroke-dashoffset 0.9s cubic-bezier(0.22,1,0.36,1)" }
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 flex flex-col items-center justify-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-display text-3xl font-bold leading-none text-foreground",
				children: [value, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-base font-semibold text-muted-foreground",
					children: "%"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 text-[11px] text-muted-foreground",
				children: "saúde geral"
			})]
		})]
	});
}
function AlbertModal({ isOpen, onClose }) {
	const [messages, setMessages] = (0, import_react.useState)([{
		sender: "albert",
		text: "Olá, Johan! Sou o Albert, a I.A. de gestão da sua operação. Como posso te ajudar hoje? (Você pode digitar ou clicar no microfone para falar comigo).",
		timestamp: /* @__PURE__ */ new Date()
	}]);
	const [inputText, setInputText] = (0, import_react.useState)("");
	const [isAudioMode, setIsAudioMode] = (0, import_react.useState)(false);
	const [isSpeaking, setIsSpeaking] = (0, import_react.useState)(false);
	const [soundEnabled, setSoundEnabled] = (0, import_react.useState)(true);
	const messagesEndRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const waveAnimationRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages, isAudioMode]);
	(0, import_react.useEffect)(() => {
		if (!isAudioMode) {
			if (waveAnimationRef.current) cancelAnimationFrame(waveAnimationRef.current);
			return;
		}
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let phase = 0;
		const render = () => {
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			ctx.strokeStyle = "rgba(86, 163, 255, 0.8)";
			ctx.lineWidth = 3;
			ctx.lineCap = "round";
			ctx.beginPath();
			for (let x = 0; x < canvas.width; x++) {
				const y = canvas.height / 2 + Math.sin(x * .05 + phase) * 15 * Math.sin(x * .01) * (isSpeaking ? 1.5 : .2);
				if (x === 0) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			}
			ctx.stroke();
			phase += isSpeaking ? .15 : .03;
			waveAnimationRef.current = requestAnimationFrame(render);
		};
		render();
		return () => {
			if (waveAnimationRef.current) cancelAnimationFrame(waveAnimationRef.current);
		};
	}, [isAudioMode, isSpeaking]);
	const speakText = (text) => {
		if (!soundEnabled) return;
		window.speechSynthesis.cancel();
		const utterance = new SpeechSynthesisUtterance(text);
		utterance.lang = "pt-BR";
		utterance.onstart = () => setIsSpeaking(true);
		utterance.onend = () => setIsSpeaking(false);
		utterance.onerror = () => setIsSpeaking(false);
		window.speechSynthesis.speak(utterance);
	};
	const getAlbertResponse = (input) => {
		const cleanInput = input.toLowerCase();
		if (cleanInput.includes("saude") || cleanInput.includes("saúde") || cleanInput.includes("como está") || cleanInput.includes("como esta")) return "Nossa operação está saudável hoje com 87% de eficiência. O ponto forte é a Captação (89%) e o Financeiro (92%). No entanto, precisamos focar na Jornada do Cliente, que está com apenas 74% de saúde devido a leads pendentes há mais de 6 horas.";
		if (cleanInput.includes("alerta") || cleanInput.includes("problema") || cleanInput.includes("atencao") || cleanInput.includes("atenção")) return "Temos 3 alertas importantes hoje: 1) 12 imóveis sem fotos profissionais na captação; 2) 8 leads sem próximo passo na jornada há 6h; 3) Ritmo de crescimento de redes sociais desacelerou 8% este mês.";
		if (cleanInput.includes("financeiro") || cleanInput.includes("receita") || cleanInput.includes("dinheiro") || cleanInput.includes("comissao") || cleanInput.includes("comissão")) return "O Financeiro vai muito bem! A receita projetada é de R$ 4,8M (alta de 23% vs mês anterior), com ticket médio de R$ 1,48M. Contudo, há 2 faturas de comissão em atraso há mais de 15 dias.";
		if (cleanInput.includes("jornada") || cleanInput.includes("atendimento") || cleanInput.includes("lead")) return "A Jornada do Cliente está em atenção (74%). Temos 287 leads em atendimento. O gargalo principal é o tempo médio de primeira resposta que subiu para 6 horas, com 8 leads aguardando há mais de 6h.";
		if (cleanInput.includes("equipe") || cleanInput.includes("pessoas") || cleanInput.includes("corretor")) return "Temos 23 corretores ativos. A produtividade está excelente com 4,2 deals por corretor e índice de satisfação interna de 8,9. Contudo, temos 2 novos corretores integrando a equipe sem um mentor definido.";
		return "Johan, analisei os dados da nossa imobiliária e a equipe está com boa performance no geral. Para diagnósticos mais precisos, você pode acessar a página de Diagnóstico Completo ou selecionar alguma Ilha específica no painel principal.";
	};
	const handleSendText = (textToSend) => {
		if (!textToSend.trim()) return;
		const userMsg = {
			sender: "user",
			text: textToSend,
			timestamp: /* @__PURE__ */ new Date()
		};
		setMessages((prev) => [...prev, userMsg]);
		setInputText("");
		setIsSpeaking(true);
		setTimeout(() => {
			const reply = getAlbertResponse(textToSend);
			setMessages((prev) => [...prev, {
				sender: "albert",
				text: reply,
				timestamp: /* @__PURE__ */ new Date()
			}]);
			speakText(reply);
		}, 800);
	};
	const handleVoiceButtonClick = () => {
		if (isAudioMode) {
			setIsAudioMode(false);
			window.speechSynthesis.cancel();
			setIsSpeaking(false);
		} else {
			setIsAudioMode(true);
			speakText("Modo de voz ativado. Como posso ajudar você, Johan?");
			setTimeout(() => {
				if (isAudioMode) {
					const mockUserAudioQuestion = "Como está a saúde da imobiliária?";
					setMessages((prev) => [...prev, {
						sender: "user",
						text: `🎙️ "${mockUserAudioQuestion}"`,
						timestamp: /* @__PURE__ */ new Date()
					}]);
					setTimeout(() => {
						const reply = getAlbertResponse(mockUserAudioQuestion);
						setMessages((prev) => [...prev, {
							sender: "albert",
							text: reply,
							timestamp: /* @__PURE__ */ new Date()
						}]);
						speakText(reply);
					}, 1e3);
				}
			}, 4e3);
		}
	};
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-background/60 p-4 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .95,
				y: 15
			},
			animate: {
				opacity: 1,
				scale: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				scale: .95,
				y: 15
			},
			transition: {
				type: "spring",
				stiffness: 350,
				damping: 28
			},
			className: "relative flex h-[580px] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-float)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-border/80 px-6 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display font-bold text-foreground",
							children: "Conversar com Albert"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Assistente de Gestão Inteligente"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSoundEnabled(!soundEnabled),
							className: "rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground",
							title: soundEnabled ? "Mutar resposta por voz" : "Ativar resposta por voz",
							children: soundEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onClose,
							className: "rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto px-6 py-4 space-y-4",
					children: [messages.map((m, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `flex w-full ${m.sender === "user" ? "justify-end" : "justify-start"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.sender === "user" ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-secondary text-foreground rounded-tl-none border border-border/50"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: m.text }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `block mt-1 text-[9px] text-right ${m.sender === "user" ? "text-primary-foreground/75" : "text-muted-foreground"}`,
								children: m.timestamp.toLocaleTimeString([], {
									hour: "2-digit",
									minute: "2-digit"
								})
							})]
						})
					}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })]
				}),
				isAudioMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-x-0 bottom-24 top-16 z-10 flex flex-col items-center justify-center bg-card/95 backdrop-blur-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 rounded-full bg-primary/20 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "h-10 w-10 animate-bounce" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display font-semibold text-foreground",
							children: isSpeaking ? "Albert falando..." : "Albert ouvindo você..."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground px-8 text-center mt-2",
							children: "\"Como está o financeiro?\" ou \"Me dê um resumo dos alertas de hoje.\""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
							ref: canvasRef,
							width: 300,
							height: 80,
							className: "mt-6 w-[300px] h-[80px]"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-border/80 bg-background/50 px-6 py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							handleSendText(inputText);
						},
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleVoiceButtonClick,
								className: `flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${isAudioMode ? "bg-critical border-critical text-primary-foreground hover:bg-critical/90" : "bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-primary"}`,
								title: isAudioMode ? "Desativar Modo de Voz" : "Conversar por Voz",
								children: isAudioMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: isAudioMode ? "Modo de voz ativo..." : "Pergunte algo sobre a operação...",
								disabled: isAudioMode,
								value: inputText,
								onChange: (e) => setInputText(e.target.value),
								className: "flex-1 rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-primary/50"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isAudioMode || !inputText.trim(),
								className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-5 w-5" })
							})
						]
					})
				})
			]
		})
	}) });
}
function FilterDropdown({ label, icon, options, selected, onChange }) {
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const dropdownRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		function handleClickOutside(event) {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: dropdownRef,
		className: "relative z-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => setIsOpen(!isOpen),
			className: cn("inline-flex items-center gap-2 rounded-xl border bg-card px-3 py-2 text-sm text-foreground transition-all", "hover:border-primary/50 hover:bg-secondary/40 shadow-[var(--shadow-soft)]", isOpen ? "border-primary/60 ring-2 ring-primary/10" : "border-border"),
			children: [
				icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-primary",
					children: icon
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: selected || label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("h-4 w-4 text-muted-foreground transition-transform", isOpen && "rotate-180") })
			]
		}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute left-0 mt-1.5 w-52 rounded-xl border border-border bg-card p-1 shadow-[var(--shadow-float)] animate-in fade-in slide-in-from-top-1 duration-150",
			children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => {
					onChange(option);
					setIsOpen(false);
				},
				className: cn("flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors", option === selected ? "bg-primary/10 text-primary font-semibold" : "text-muted-foreground hover:bg-secondary hover:text-foreground"),
				children: [option, option === selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })]
			}, option))
		})]
	});
}
var TOUR_STEPS = [
	{
		targetSelector: null,
		title: "Bem-vindo ao Cérebro do CRM! 🧠",
		content: "Olá, Johan! Sou o Albert, a inteligência artificial da sua imobiliária. Estou aqui para te guiar pelos painéis e mostrar como monitorar a saúde da sua operação em tempo real. Vamos começar?",
		position: "bottom",
		isWelcome: true
	},
	{
		targetSelector: "#filter-bar-container",
		title: "🎯 Filtros de Operação",
		content: "Aqui você filtra a data, unidade ou equipe. Veja o dashboard inteiro se adaptar dinamicamente!",
		position: "bottom"
	},
	{
		targetSelector: "#islands-grid-container",
		title: "🏝️ Ilhas Operacionais",
		content: "Os cards representam cada setor da imobiliária. A cor e a porcentagem indicam a saúde atual. Clique em qualquer ilha para ver os detalhes.",
		position: "bottom"
	},
	{
		targetSelector: "#islands-grid-container",
		title: "📊 Métricas Rápidas",
		content: "Clique em qualquer ilha para abrir o Drawer de detalhes na direita. Clique nela novamente para fechar. Experimente agora!",
		position: "right"
	},
	{
		targetSelector: "#albert-search-button",
		title: "🤖 Pergunte ao Albert",
		content: "Nossa I.A. responde por texto ou por voz (clicando no microfone). Você também pode abrir usando Cmd+K.",
		position: "bottom"
	},
	{
		targetSelector: "#notifications-bell-button",
		title: "🔔 Alertas Ativos",
		content: "Fique de olho nas notificações geradas por Albert para saber quais pendências resolver hoje.",
		position: "bottom"
	},
	{
		targetSelector: "#user-profile-button",
		title: "👤 Menu do Usuário",
		content: "Aqui você altera para o Modo Escuro e pode reiniciar este Tour de Integração sempre que quiser.",
		position: "bottom"
	}
];
function TourGuide({ isActive, onClose }) {
	const [currentStep, setCurrentStep] = (0, import_react.useState)(0);
	const [highlightStyle, setHighlightStyle] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (!isActive) return;
		const step = TOUR_STEPS[currentStep];
		if (!step || !step.targetSelector) {
			setHighlightStyle({ display: "none" });
			return;
		}
		const updateHighlight = () => {
			const element = document.querySelector(step.targetSelector);
			if (element) {
				const rect = element.getBoundingClientRect();
				const pad = 10;
				setHighlightStyle({
					position: "fixed",
					top: `${rect.top - pad}px`,
					left: `${rect.left - pad}px`,
					width: `${rect.width + pad * 2}px`,
					height: `${rect.height + pad * 2}px`,
					borderRadius: "18px",
					boxShadow: "0 0 0 9999px rgba(0,0,0,0.72)",
					outline: "2.5px solid rgba(255,255,255,0.45)",
					outlineOffset: "0px",
					zIndex: 48,
					transition: "top 0.35s cubic-bezier(0.22,1,0.36,1), left 0.35s cubic-bezier(0.22,1,0.36,1), width 0.35s cubic-bezier(0.22,1,0.36,1), height 0.35s cubic-bezier(0.22,1,0.36,1)",
					pointerEvents: "none"
				});
				element.scrollIntoView({
					behavior: "smooth",
					block: "nearest"
				});
			} else setHighlightStyle({ display: "none" });
		};
		const timer = setTimeout(updateHighlight, 320);
		window.addEventListener("resize", updateHighlight);
		window.addEventListener("scroll", updateHighlight, true);
		return () => {
			clearTimeout(timer);
			window.removeEventListener("resize", updateHighlight);
			window.removeEventListener("scroll", updateHighlight, true);
		};
	}, [currentStep, isActive]);
	if (!isActive) return null;
	const step = TOUR_STEPS[currentStep];
	const handleNext = () => {
		if (currentStep < TOUR_STEPS.length - 1) setCurrentStep(currentStep + 1);
		else setCurrentStep(TOUR_STEPS.length);
	};
	const handlePrev = () => {
		if (currentStep > 0) setCurrentStep(currentStep - 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[48] pointer-events-none",
		children: [
			currentStep > 0 && currentStep < TOUR_STEPS.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: highlightStyle }),
			currentStep === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-auto fixed inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-auto fixed inset-0 z-[52] flex items-center justify-center p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: currentStep < TOUR_STEPS.length ? step.isWelcome ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							scale: .93,
							y: 24
						},
						animate: {
							opacity: 1,
							scale: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							scale: .93,
							y: -12
						},
						transition: {
							type: "spring",
							stiffness: 280,
							damping: 26
						},
						className: "relative w-full max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-[var(--shadow-float)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: onClose,
								className: "absolute top-4 right-4 rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-center mb-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-3 rounded-full bg-primary/10 animate-ping opacity-50" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground shadow-[0_8px_32px_-8px_rgba(86,130,255,0.5)]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "h-10 w-10" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-healthy border-2 border-card",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3 text-white" })
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl font-extrabold tracking-tight text-foreground",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted-foreground",
								children: step.content
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 flex justify-center gap-1.5",
								children: TOUR_STEPS.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1.5 rounded-full transition-all duration-300 ${i === currentStep ? "w-5 bg-primary" : "w-1.5 bg-border"}` }, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-col gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleNext,
									className: "w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-[1.02] active:scale-95",
									children: "Começar o Tour →"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: onClose,
									className: "w-full rounded-xl py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors",
									children: "Já conheço o sistema, pular"
								})]
							})
						]
					}, "welcome") : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							scale: .95,
							y: 10
						},
						animate: {
							opacity: 1,
							scale: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							scale: .95,
							y: 10
						},
						className: "w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-float)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-bold uppercase tracking-wider text-primary",
									children: [
										"Passo ",
										currentStep,
										" de ",
										TOUR_STEPS.length - 1
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: onClose,
									className: "rounded-lg p-1 text-muted-foreground hover:bg-secondary hover:text-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex gap-1",
								children: TOUR_STEPS.slice(1).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1 flex-1 rounded-full transition-all duration-300 ${i < currentStep ? "bg-primary" : "bg-border"}` }, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "mt-3 font-display text-base font-bold text-foreground",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs leading-relaxed text-muted-foreground",
								children: step.content
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handlePrev,
									disabled: currentStep === 0,
									className: "text-xs font-semibold text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none",
									children: "Voltar"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: onClose,
										className: "rounded-lg px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground",
										children: "Pular Tour"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: handleNext,
										className: "inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/95 transition-transform active:scale-95",
										children: ["Próximo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })]
									})]
								})]
							})
						]
					}, currentStep) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							scale: .95
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						className: "w-full max-w-sm rounded-2xl border border-border bg-card p-6 text-center shadow-[var(--shadow-float)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-full bg-healthy-soft p-3 text-healthy",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-10 w-10 animate-bounce" })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "mt-4 font-display text-lg font-bold text-foreground",
								children: "Parabéns, Johan! 🎉"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs leading-relaxed text-muted-foreground",
								children: "Você concluiu o tour do Cérebro do CRM. Agora você sabe como monitorar a saúde da sua imobiliária e resolver alertas com a ajuda de Albert."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: onClose,
								className: "mt-5 w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95",
								children: "Começar a usar"
							})
						]
					}, "congrats")
				})
			})
		]
	});
}
var defaultFilters = {
	statusFilters: [],
	healthMin: 0,
	healthMax: 100,
	sortBy: "name",
	showOnlyAlerts: false,
	islandTypes: []
};
var STATUS_OPTIONS = [
	{
		id: "saudavel",
		label: "Saudável",
		color: "bg-healthy",
		textColor: "text-healthy",
		bgSoft: "bg-healthy-soft"
	},
	{
		id: "atencao",
		label: "Atenção",
		color: "bg-warning",
		textColor: "text-warning",
		bgSoft: "bg-warning-soft"
	},
	{
		id: "critico",
		label: "Alerta",
		color: "bg-critical",
		textColor: "text-critical",
		bgSoft: "bg-critical-soft"
	}
];
var ISLAND_TYPES = [
	"Captação de Imóveis",
	"Redes Sociais",
	"Anúncios",
	"Pessoas e Equipe",
	"Jornada do Cliente",
	"Financeiro",
	"Inteligência de Mercado",
	"Qualidade",
	"Contratos e Propostas"
];
var SORT_OPTIONS = [
	{
		id: "name",
		label: "Nome (A-Z)"
	},
	{
		id: "health-asc",
		label: "Saúde (menor primeiro)"
	},
	{
		id: "health-desc",
		label: "Saúde (maior primeiro)"
	},
	{
		id: "trend-desc",
		label: "Tendência (maior)"
	}
];
function ChipToggle({ active, onClick, children, colorClass }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		className: cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-all duration-150", active ? cn("border-transparent text-foreground", colorClass ?? "bg-primary/10 text-primary") : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"),
		children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" }), children]
	});
}
function AdvancedFiltersDrawer({ isOpen, onClose, onApply }) {
	const [filters, setFilters] = (0, import_react.useState)(defaultFilters);
	const toggleStatus = (id) => {
		setFilters((prev) => ({
			...prev,
			statusFilters: prev.statusFilters.includes(id) ? prev.statusFilters.filter((s) => s !== id) : [...prev.statusFilters, id]
		}));
	};
	const toggleIsland = (name) => {
		setFilters((prev) => ({
			...prev,
			islandTypes: prev.islandTypes.includes(name) ? prev.islandTypes.filter((n) => n !== name) : [...prev.islandTypes, name]
		}));
	};
	const handleReset = () => setFilters(defaultFilters);
	const handleApply = () => {
		onApply(filters);
		onClose();
	};
	const activeCount = filters.statusFilters.length + filters.islandTypes.length + (filters.showOnlyAlerts ? 1 : 0) + (filters.healthMin > 0 || filters.healthMax < 100 ? 1 : 0) + (filters.sortBy !== "name" ? 1 : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		onClick: onClose,
		className: "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
	}, "backdrop"), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: { x: "100%" },
		animate: { x: 0 },
		exit: { x: "100%" },
		transition: {
			type: "spring",
			stiffness: 320,
			damping: 32
		},
		className: "fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-[var(--shadow-float)] border-l border-border",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-border/80 px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-5 w-5 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-bold text-foreground",
							children: "Filtros Avançados"
						}),
						activeCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground",
							children: activeCount
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "rounded-xl p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 overflow-y-auto px-5 py-5 space-y-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3",
							children: "Status de Saúde"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: STATUS_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ChipToggle, {
								active: filters.statusFilters.includes(opt.id),
								onClick: () => toggleStatus(opt.id),
								colorClass: cn(opt.bgSoft, opt.textColor),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-2 w-2 rounded-full", opt.color) }), opt.label]
							}, opt.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 rounded-xl bg-secondary/50 p-3 space-y-1.5 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-healthy" }), "Saudável"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold text-foreground",
										children: "90% – 100%"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-warning" }), "Atenção"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold text-foreground",
										children: "60% – 89%"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-critical" }), "Alerta"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-semibold text-foreground",
										children: "0% – 59%"
									})]
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3",
						children: [
							"Faixa de Saúde: ",
							filters.healthMin,
							"% – ",
							filters.healthMax,
							"%"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-xs text-muted-foreground mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mínimo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [filters.healthMin, "%"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 100,
							value: filters.healthMin,
							onChange: (e) => setFilters((prev) => ({
								...prev,
								healthMin: Math.min(Number(e.target.value), prev.healthMax - 5)
							})),
							className: "w-full accent-primary"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between text-xs text-muted-foreground mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Máximo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [filters.healthMax, "%"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 100,
							value: filters.healthMax,
							onChange: (e) => setFilters((prev) => ({
								...prev,
								healthMax: Math.max(Number(e.target.value), prev.healthMin + 5)
							})),
							className: "w-full accent-primary"
						})] })]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3",
						children: "Ordenar por"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: SORT_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setFilters((prev) => ({
								...prev,
								sortBy: opt.id
							})),
							className: cn("rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-all", filters.sortBy === opt.id ? "border-primary/60 bg-primary/5 text-primary ring-1 ring-primary/20" : "border-border bg-secondary/30 text-muted-foreground hover:border-primary/30 hover:text-foreground"),
							children: opt.label
						}, opt.id))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-2xl border border-border bg-secondary/30 px-4 py-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-foreground",
							children: "Somente com alertas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Exibir apenas ilhas com avisos ativos"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setFilters((prev) => ({
								...prev,
								showOnlyAlerts: !prev.showOnlyAlerts
							})),
							className: cn("relative inline-flex h-6 w-10 items-center rounded-full transition-colors duration-200", filters.showOnlyAlerts ? "bg-primary" : "bg-secondary"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200", filters.showOnlyAlerts ? "translate-x-5" : "translate-x-1") })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-[11px] font-bold uppercase tracking-wider text-muted-foreground/80 mb-3",
						children: "Ilhas específicas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: ISLAND_TYPES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipToggle, {
							active: filters.islandTypes.includes(name),
							onClick: () => toggleIsland(name),
							colorClass: "bg-primary/10 text-primary",
							children: name
						}, name))
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border/80 px-5 py-4 flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: handleReset,
					className: "inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), "Limpar"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: handleApply,
					className: "flex-1 rounded-xl bg-primary py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-transform active:scale-95",
					children: ["Aplicar filtros ", activeCount > 0 && `(${activeCount})`]
				})]
			})
		]
	}, "drawer")] }) });
}
var initialAlerts = [
	{
		id: 1,
		type: "warning",
		tone: "text-warning",
		bg: "bg-warning-soft",
		text: "12 imóveis sem fotos profissionais"
	},
	{
		id: 2,
		type: "critical",
		tone: "text-critical",
		bg: "bg-critical-soft",
		text: "8 leads sem próximo passo há 6h"
	},
	{
		id: 3,
		type: "success",
		tone: "text-healthy",
		bg: "bg-healthy-soft",
		text: "Campanha do Instagram com excelente resultado"
	}
];
function Dashboard() {
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [isAlbertOpen, setIsAlbertOpen] = (0, import_react.useState)(false);
	const [isTourActive, setIsTourActive] = (0, import_react.useState)(false);
	const [tourKey, setTourKey] = (0, import_react.useState)(0);
	const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = (0, import_react.useState)(false);
	const [_advancedFilters, setAdvancedFilters] = (0, import_react.useState)(null);
	const [dateRange, setDateRange] = (0, import_react.useState)("01 – 31 Mai, 2025");
	const [unit, setUnit] = (0, import_react.useState)("Todas as unidades");
	const [team, setTeam] = (0, import_react.useState)("Todas as equipes");
	const [isNotificationsOpen, setIsNotificationsOpen] = (0, import_react.useState)(false);
	const [isProfileOpen, setIsProfileOpen] = (0, import_react.useState)(false);
	const [alertsList, setAlertsList] = (0, import_react.useState)(initialAlerts);
	(0, import_react.useEffect)(() => {
		if (!localStorage.getItem("crm_tour_completed")) setIsTourActive(true);
	}, []);
	(0, import_react.useEffect)(() => {
		function handleKeyDown(e) {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setIsAlbertOpen((prev) => !prev);
			}
			if (e.key === "Escape") {
				setIsAlbertOpen(false);
				setIsNotificationsOpen(false);
				setIsProfileOpen(false);
				setSelectedId(null);
				setIsTourActive(false);
			}
			if (!isAlbertOpen && !isTourActive && e.key >= "1" && e.key <= "9") {
				const targetIsland = filteredIslands[parseInt(e.key) - 1];
				if (targetIsland) setSelectedId((cur) => cur === targetIsland.id ? null : targetIsland.id);
			}
		}
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isAlbertOpen, isTourActive]);
	const filteredIslands = (0, import_react.useMemo)(() => getFilteredIslands(dateRange, unit, team), [
		dateRange,
		unit,
		team
	]);
	const selected = (0, import_react.useMemo)(() => filteredIslands.find((i) => i.id === selectedId) ?? null, [selectedId, filteredIslands]);
	const handleClearAlert = (id, e) => {
		e.stopPropagation();
		setAlertsList((prev) => prev.filter((a) => a.id !== id));
	};
	const handleCloseTour = () => {
		setIsTourActive(false);
		localStorage.setItem("crm_tour_completed", "true");
	};
	const handleStartTour = () => {
		setTourKey((k) => k + 1);
		setIsTourActive(true);
		setIsProfileOpen(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				onOpenAlbert: () => setIsAlbertOpen(true),
				isNotificationsOpen,
				setIsNotificationsOpen,
				isProfileOpen,
				setIsProfileOpen,
				alertsList,
				onClearAlert: handleClearAlert,
				onStartTour: handleStartTour
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-7xl px-4 pb-16 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterBar, {
					dateRange,
					setDateRange,
					unit,
					setUnit,
					team,
					setTeam,
					onOpenAdvancedFilters: () => setIsAdvancedFiltersOpen(true)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlbertHero, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-label": "Indicadores por ilha",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-sm font-semibold text-foreground",
									children: "Ilhas da operação"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden md:inline text-[11px] text-muted-foreground bg-secondary px-2 py-0.5 rounded-md font-mono",
										children: "Atalho: Teclas 1-9"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Toque em uma ilha para ver seus indicadores"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								id: "islands-grid-container",
								className: "grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3",
								children: filteredIslands.map((island) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IslandCard, {
									island,
									selected: selected?.id === island.id,
									dimmed: selected !== null && selected.id !== island.id,
									onSelect: () => setSelectedId((cur) => cur === island.id ? null : island.id)
								}, island.id))
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "space-y-6 lg:sticky lg:top-24 lg:self-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResumoGeral, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alertas, {
							alerts: alertsList,
							onClear: handleClearAlert
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailPanel, {
				island: selected,
				onClose: () => setSelectedId(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvancedFiltersDrawer, {
				isOpen: isAdvancedFiltersOpen,
				onClose: () => setIsAdvancedFiltersOpen(false),
				onApply: (filters) => setAdvancedFilters(filters)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlbertModal, {
				isOpen: isAlbertOpen,
				onClose: () => setIsAlbertOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TourGuide, {
				isActive: isTourActive,
				onClose: handleCloseTour
			}, tourKey)
		]
	});
}
function Header({ onOpenAlbert, isNotificationsOpen, setIsNotificationsOpen, isProfileOpen, setIsProfileOpen, alertsList, onClearAlert, onStartTour }) {
	const [isDarkMode, setIsDarkMode] = (0, import_react.useState)(false);
	const toggleDarkMode = () => {
		setIsDarkMode(!isDarkMode);
		if (!isDarkMode) document.documentElement.classList.add("dark");
		else document.documentElement.classList.remove("dark");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground shadow-[var(--shadow-soft)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "h-5 w-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "leading-tight",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-base font-bold tracking-tight text-foreground",
						children: "Cérebro do CRM"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden text-xs text-muted-foreground sm:block",
						children: "Visão inteligente da sua operação imobiliária"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 sm:gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						id: "albert-search-button",
						onClick: onOpenAlbert,
						className: "flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground shadow-[var(--shadow-soft)] hover:border-primary/40 transition-colors",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-primary" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: "Pergunte ao Albert…"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "ml-2 rounded-md bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground",
								children: "⌘K"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							id: "notifications-bell-button",
							onClick: () => {
								setIsNotificationsOpen(!isNotificationsOpen);
								setIsProfileOpen(false);
							},
							"aria-label": "Notificações",
							className: cn("relative flex h-10 w-10 items-center justify-center rounded-xl border bg-card text-muted-foreground transition-all hover:text-foreground", isNotificationsOpen ? "border-primary/60 ring-2 ring-primary/10 text-foreground" : "border-border"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-5 w-5" }), alertsList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-critical animate-pulse" })]
						}), isNotificationsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute right-0 mt-2 w-72 rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-float)] z-30 animate-in fade-in slide-in-from-top-2 duration-150",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-b border-border/80 pb-2 mb-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold uppercase text-foreground",
									children: "Notificações"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] bg-secondary text-muted-foreground px-1.5 py-0.5 rounded-full font-semibold",
									children: [alertsList.length, " novas"]
								})]
							}), alertsList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground text-center py-4",
								children: "Nenhuma notificação"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: alertsList.map((alert) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2 items-start p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-xs text-foreground group",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("p-1 rounded-lg shrink-0 mt-0.5", alert.bg, alert.tone),
											children: alert.type === "critical" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex-1 leading-snug",
											children: alert.text
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: (e) => onClearAlert(alert.id, e),
											className: "text-muted-foreground hover:text-critical opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" })
										})
									]
								}, alert.id))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							id: "user-profile-button",
							onClick: () => {
								setIsProfileOpen(!isProfileOpen);
								setIsNotificationsOpen(false);
							},
							className: cn("flex items-center gap-2 rounded-xl border bg-card py-1.5 pl-1.5 pr-2.5 transition-all hover:border-primary/40", isProfileOpen ? "border-primary/60 ring-2 ring-primary/10" : "border-border"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground",
									children: "J"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hidden leading-tight sm:block text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-foreground",
										children: "Johan"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-muted-foreground",
										children: "Gestor"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 text-muted-foreground" })
							]
						}), isProfileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute right-0 mt-2 w-60 rounded-2xl border border-border bg-card p-1.5 shadow-[var(--shadow-float)] z-30 animate-in fade-in slide-in-from-top-2 duration-150",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "px-3 py-2.5 border-b border-border/80 mb-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground",
											children: "J"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-foreground",
											children: "Johan Silva"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-muted-foreground",
											children: "johan@crmcerebro.com"
										})] })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setIsProfileOpen(false);
										onStartTour();
									},
									className: "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs text-primary font-bold hover:bg-primary/5 transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4" }),
										"Iniciar Tour Guiado",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto text-[10px] bg-primary/10 px-1.5 py-0.5 rounded font-mono",
											children: "Tour"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/perfil",
									onClick: () => setIsProfileOpen(false),
									className: "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-4 w-4" }), "Meu Perfil"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/configuracoes",
									onClick: () => setIsProfileOpen(false),
									className: "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "h-4 w-4" }), "Configurações"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: toggleDarkMode,
									className: "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2",
										children: [isDarkMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4" }), "Modo Escuro"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200", isDarkMode ? "bg-primary" : "bg-secondary"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200", isDarkMode ? "translate-x-4" : "translate-x-1") })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-border/80 my-1" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/login",
									className: "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs text-critical hover:bg-critical-soft transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), "Sair do Painel"]
								})
							]
						})]
					})
				]
			})]
		})
	});
}
function FilterBar({ dateRange, setDateRange, unit, setUnit, team, setTeam, onOpenAdvancedFilters }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "filter-bar-container",
		className: "flex flex-wrap items-center gap-3 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterDropdown, {
				label: "Período",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4" }),
				options: [
					"01 – 31 Mai, 2025",
					"Últimos 7 dias",
					"Últimos 30 dias",
					"Ano Atual (2025)"
				],
				selected: dateRange,
				onChange: setDateRange
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterDropdown, {
				label: "Unidade",
				options: [
					"Todas as unidades",
					"Unidade Jardins",
					"Unidade Pinheiros",
					"Unidade Alphaville"
				],
				selected: unit,
				onChange: setUnit
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterDropdown, {
				label: "Equipe",
				options: [
					"Todas as equipes",
					"Equipe Alpha",
					"Equipe Beta",
					"Equipe Premium"
				],
				selected: team,
				onChange: setTeam
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => onOpenAdvancedFilters(),
				className: "ml-auto inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-secondary/40 shadow-[var(--shadow-soft)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-4 w-4 text-primary" }), "Filtros Avançados"]
			})
		]
	});
}
function AlbertHero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		id: "albert-hero-container",
		initial: {
			opacity: 0,
			y: 10
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: {
			duration: .4,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		className: "relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground shadow-[var(--shadow-island)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "h-7 w-7" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-healthy" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-lg font-bold text-foreground",
					children: "Bom dia, Johan! 👋"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Sua operação está",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-healthy",
							children: [overview.health, "% saudável"]
						}),
						" hoje."
					]
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/diagnostico",
				className: "inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5",
				children: ["Ver diagnóstico completo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
			})]
		})
	});
}
function ResumoGeral() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-sm font-semibold text-foreground",
				children: "Resumo geral"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-col items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HealthRing, { value: overview.health })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegendRow, {
						color: "bg-healthy",
						label: "áreas saudáveis",
						value: overview.healthy
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegendRow, {
						color: "bg-warning",
						label: "áreas em atenção",
						value: overview.attention
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegendRow, {
						color: "bg-critical",
						label: "áreas críticas",
						value: overview.critical
					})
				]
			})
		]
	});
}
function LegendRow({ color, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-2 text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2.5 w-2.5 rounded-full ${color}` }), label]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-semibold text-foreground",
			children: value
		})]
	});
}
function Alertas({ alerts, onClear }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-sm font-semibold text-foreground",
					children: "Alertas Ativos"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground",
					children: alerts.length
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-3",
				children: alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground text-center py-2",
					children: "Todos os alertas foram resolvidos!"
				}) : alerts.map((a) => {
					const Icon = a.type === "critical" ? Clock : TriangleAlert;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3 group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${a.bg} ${a.tone}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm leading-snug text-foreground",
								children: a.text
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: (e) => onClear(a.id, e),
							className: "text-muted-foreground hover:text-critical opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-secondary",
							title: "Marcar como lido",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
						})]
					}, a.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/diagnostico",
				className: "mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:opacity-80",
				children: ["Ver diagnóstico detalhado", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
			})
		]
	});
}
//#endregion
export { Dashboard as component };
