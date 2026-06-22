import { useMemo, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, Bot, Building2, Calendar, CheckCircle2, ChevronDown, Clock, FileSignature, LineChart, Megaphone, Route, Search, Share2, SlidersHorizontal, Star, Users, Wallet, X } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
//#region src/data/islands.ts
var islands = [
	{
		id: "captacao",
		name: "Captação de Imóveis",
		icon: Building2,
		value: "1.432",
		unit: "imóveis ativos",
		trend: 24,
		health: 89,
		status: "saudavel",
		insight: "Captação acima da meta mensal, com forte entrada de imóveis exclusivos.",
		spark: [
			980,
			1040,
			1110,
			1180,
			1250,
			1340,
			1432
		],
		metrics: [
			{
				label: "Novos no mês",
				value: "186",
				trend: 24
			},
			{
				label: "Exclusivos",
				value: "742"
			},
			{
				label: "Tempo médio de captação",
				value: "9 dias",
				trend: -8
			}
		]
	},
	{
		id: "redes",
		name: "Redes Sociais",
		icon: Share2,
		value: "24.521",
		unit: "seguidores totais",
		trend: 8,
		health: 76,
		status: "atencao",
		insight: "Engajamento estável, mas o ritmo de novos seguidores desacelerou.",
		spark: [
			21800,
			22400,
			22900,
			23300,
			23800,
			24100,
			24521
		],
		metrics: [
			{
				label: "Engajamento médio",
				value: "4,1%",
				trend: 3
			},
			{
				label: "Novos seguidores",
				value: "1.821",
				trend: 8
			},
			{
				label: "Alcance (30d)",
				value: "318 mil",
				trend: 12
			}
		]
	},
	{
		id: "anuncios",
		name: "Anúncios",
		icon: Megaphone,
		value: "312",
		unit: "anúncios ativos",
		trend: 16,
		health: 82,
		status: "saudavel",
		insight: "Boa cobertura nos portais, com destaque para imóveis premium.",
		spark: [
			248,
			262,
			271,
			284,
			295,
			304,
			312
		],
		metrics: [
			{
				label: "Portais ativos",
				value: "5"
			},
			{
				label: "Visualizações (30d)",
				value: "92 mil",
				trend: 16
			},
			{
				label: "Custo por lead",
				value: "R$ 38",
				trend: -6
			}
		]
	},
	{
		id: "pessoas",
		name: "Pessoas e Equipe",
		icon: Users,
		value: "23",
		unit: "corretores ativos",
		trend: 5,
		health: 85,
		status: "saudavel",
		insight: "Equipe engajada com produtividade equilibrada entre os corretores.",
		spark: [
			19,
			20,
			20,
			21,
			22,
			22,
			23
		],
		metrics: [
			{
				label: "Produtividade média",
				value: "4,2 deals",
				trend: 5
			},
			{
				label: "Onboarding ativo",
				value: "2"
			},
			{
				label: "Satisfação interna",
				value: "8,9",
				trend: 4
			}
		]
	},
	{
		id: "jornada",
		name: "Jornada do Cliente",
		icon: Route,
		value: "287",
		unit: "leads em atendimento",
		trend: 18,
		health: 74,
		status: "atencao",
		insight: "Volume crescente de leads, atenção ao tempo de primeira resposta.",
		spark: [
			210,
			228,
			244,
			256,
			268,
			279,
			287
		],
		metrics: [
			{
				label: "Tempo 1ª resposta",
				value: "6h",
				trend: -3
			},
			{
				label: "Taxa de conversão",
				value: "32,8%",
				trend: 14
			},
			{
				label: "Em negociação",
				value: "61",
				trend: 9
			}
		]
	},
	{
		id: "financeiro",
		name: "Financeiro",
		icon: Wallet,
		value: "R$ 4,8M",
		unit: "receita projetada",
		trend: 23,
		health: 92,
		status: "saudavel",
		insight: "Receita projetada acima do trimestre anterior, ticket médio em alta.",
		spark: [
			3.6,
			3.9,
			4.1,
			4.3,
			4.5,
			4.6,
			4.8
		],
		metrics: [
			{
				label: "Ticket médio",
				value: "R$ 1,48M",
				trend: 9
			},
			{
				label: "Comissões previstas",
				value: "R$ 288k",
				trend: 23
			},
			{
				label: "Inadimplência",
				value: "1,2%",
				trend: -2
			}
		]
	},
	{
		id: "mercado",
		name: "Inteligência de Mercado",
		icon: LineChart,
		value: "+12%",
		unit: "variação m² (30d)",
		trend: 6,
		health: 78,
		status: "atencao",
		insight: "Valorização consistente na região, oportunidade para reavaliar carteira.",
		spark: [
			3,
			4,
			6,
			7,
			9,
			10,
			12
		],
		metrics: [
			{
				label: "Preço médio m²",
				value: "R$ 9.240",
				trend: 12
			},
			{
				label: "Liquidez média",
				value: "47 dias",
				trend: -5
			},
			{
				label: "Demanda relativa",
				value: "Alta",
				trend: 6
			}
		]
	},
	{
		id: "qualidade",
		name: "Qualidade",
		icon: Star,
		value: "8,7",
		unit: "NPS médio",
		trend: 5,
		health: 81,
		status: "saudavel",
		insight: "Clientes satisfeitos com o atendimento, avaliações positivas crescendo.",
		spark: [
			8.1,
			8.2,
			8.3,
			8.4,
			8.5,
			8.6,
			8.7
		],
		metrics: [
			{
				label: "Avaliações (30d)",
				value: "164",
				trend: 5
			},
			{
				label: "Promotores",
				value: "78%",
				trend: 4
			},
			{
				label: "Reclamações",
				value: "6",
				trend: -12
			}
		]
	},
	{
		id: "contratos",
		name: "Contratos e Propostas",
		icon: FileSignature,
		value: "19",
		unit: "propostas em andamento",
		trend: 11,
		health: 88,
		status: "saudavel",
		insight: "Pipeline saudável, com boa taxa de fechamento nas propostas recentes.",
		spark: [
			12,
			13,
			15,
			16,
			17,
			18,
			19
		],
		metrics: [
			{
				label: "Em assinatura",
				value: "7"
			},
			{
				label: "Fechados no mês",
				value: "11",
				trend: 11
			},
			{
				label: "Taxa de fechamento",
				value: "58%",
				trend: 6
			}
		]
	}
];
var statusLabel = {
	saudavel: "Saudável",
	atencao: "Atenção",
	critico: "Crítico"
};
var overview = {
	health: 87,
	healthy: 7,
	attention: 2,
	critical: 0
};
//#endregion
//#region src/lib/utils.ts
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
//#region src/components/dashboard/IslandCard.tsx
var statusColor = {
	saudavel: "text-healthy",
	atencao: "text-warning",
	critico: "text-critical"
};
var statusDot = {
	saudavel: "bg-healthy",
	atencao: "bg-warning",
	critico: "bg-critical"
};
function IslandCard({ island, selected, dimmed, onSelect }) {
	const Icon = island.icon;
	const positive = island.trend >= 0;
	return /* @__PURE__ */ jsxs(motion.button, {
		type: "button",
		onClick: onSelect,
		"aria-pressed": selected,
		initial: false,
		animate: {
			y: selected ? -6 : 0,
			opacity: dimmed ? .5 : 1,
			scale: dimmed ? .985 : 1
		},
		whileHover: { y: -6 },
		transition: {
			type: "spring",
			stiffness: 320,
			damping: 26
		},
		className: cn("group relative flex w-full flex-col rounded-2xl border bg-card p-5 text-left", "shadow-[var(--shadow-island)] transition-colors", selected ? "border-primary/60 ring-2 ring-primary/30" : "border-border hover:border-primary/30"),
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "island-base",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ jsx("span", {
					className: cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors", selected ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"),
					children: /* @__PURE__ */ jsx(Icon, {
						className: "h-5 w-5",
						strokeWidth: 2
					})
				}), /* @__PURE__ */ jsxs("span", {
					className: cn("inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs font-semibold", positive ? "text-healthy" : "text-critical"),
					children: [
						positive ? /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-3 w-3" }) : /* @__PURE__ */ jsx(ArrowDownRight, { className: "h-3 w-3" }),
						Math.abs(island.trend),
						"%"
					]
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground",
				children: island.name
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-1 font-display text-2xl font-bold leading-tight text-foreground",
				children: island.value
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-xs text-muted-foreground",
				children: island.unit
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-3 flex items-center gap-1.5",
				children: [/* @__PURE__ */ jsx("span", { className: cn("h-2 w-2 rounded-full", statusDot[island.status]) }), /* @__PURE__ */ jsxs("span", {
					className: cn("text-xs font-medium", statusColor[island.status]),
					children: [
						statusLabel[island.status],
						" ",
						island.health,
						"%"
					]
				})]
			})
		]
	});
}
//#endregion
//#region src/components/dashboard/Sparkline.tsx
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
	return /* @__PURE__ */ jsxs("svg", {
		viewBox: `0 0 ${width} ${height}`,
		className,
		preserveAspectRatio: "none",
		role: "img",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", {
				id: gradId,
				x1: "0",
				y1: "0",
				x2: "0",
				y2: "1",
				children: [/* @__PURE__ */ jsx("stop", {
					offset: "0%",
					stopColor: stroke,
					stopOpacity: "0.22"
				}), /* @__PURE__ */ jsx("stop", {
					offset: "100%",
					stopColor: stroke,
					stopOpacity: "0"
				})]
			}) }),
			/* @__PURE__ */ jsx("polygon", {
				points: area,
				fill: `url(#${gradId})`
			}),
			/* @__PURE__ */ jsx("polyline", {
				points: line,
				fill: "none",
				stroke,
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ jsx("circle", {
				cx: points[points.length - 1][0],
				cy: points[points.length - 1][1],
				r: "2.6",
				fill: stroke
			})
		]
	});
}
//#endregion
//#region src/components/dashboard/DetailPanel.tsx
var statusStyles = {
	saudavel: {
		dot: "bg-healthy",
		text: "text-healthy",
		soft: "bg-healthy-soft"
	},
	atencao: {
		dot: "bg-warning",
		text: "text-warning",
		soft: "bg-warning-soft"
	},
	critico: {
		dot: "bg-critical",
		text: "text-critical",
		soft: "bg-critical-soft"
	}
};
var strokeByStatus = {
	saudavel: "var(--color-healthy)",
	atencao: "var(--color-warning)",
	critico: "var(--color-critical)"
};
function DetailPanel({ island, onClose }) {
	const Icon = island.icon;
	const s = statusStyles[island.status];
	return /* @__PURE__ */ jsx(AnimatePresence, {
		mode: "wait",
		children: /* @__PURE__ */ jsxs(motion.div, {
			initial: {
				opacity: 0,
				y: 12
			},
			animate: {
				opacity: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				y: -8
			},
			transition: {
				duration: .28,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			className: "rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground",
							children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" })
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "text-[11px] font-semibold uppercase tracking-wide text-primary",
							children: "Ilha selecionada"
						}), /* @__PURE__ */ jsx("h3", {
							className: "font-display text-base font-bold leading-tight text-foreground",
							children: island.name
						})] })]
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Fechar detalhes",
						className: "rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
						children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-5 flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "font-display text-3xl font-bold leading-none text-foreground",
						children: island.value
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: island.unit
					})] }), /* @__PURE__ */ jsx(Sparkline, {
						data: island.spark,
						stroke: strokeByStatus[island.status],
						className: "h-10 w-28 shrink-0"
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-4 flex items-center gap-2",
					children: [/* @__PURE__ */ jsxs("span", {
						className: cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", s.soft, s.text),
						children: [
							/* @__PURE__ */ jsx("span", { className: cn("h-2 w-2 rounded-full", s.dot) }),
							statusLabel[island.status],
							" · ",
							island.health,
							"%"
						]
					}), /* @__PURE__ */ jsxs("span", {
						className: cn("inline-flex items-center gap-1 text-xs font-semibold", island.trend >= 0 ? "text-healthy" : "text-critical"),
						children: [
							island.trend >= 0 ? /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsx(ArrowDownRight, { className: "h-3.5 w-3.5" }),
							Math.abs(island.trend),
							"% vs mês anterior"
						]
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-4 rounded-xl bg-secondary/70 p-3 text-xs leading-relaxed text-muted-foreground",
					children: island.insight
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-4 space-y-1",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground",
						children: "Indicadores da ilha"
					}), /* @__PURE__ */ jsx("div", {
						className: "divide-y divide-border",
						children: island.metrics.map((m) => /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between py-2.5",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-sm text-muted-foreground",
								children: m.label
							}), /* @__PURE__ */ jsxs("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-sm font-semibold text-foreground",
									children: m.value
								}), m.trend !== void 0 && /* @__PURE__ */ jsxs("span", {
									className: cn("inline-flex items-center gap-0.5 text-xs font-medium", m.trend >= 0 ? "text-healthy" : "text-critical"),
									children: [
										m.trend >= 0 ? /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-3 w-3" }) : /* @__PURE__ */ jsx(ArrowDownRight, { className: "h-3 w-3" }),
										Math.abs(m.trend),
										"%"
									]
								})]
							})]
						}, m.label))
					})]
				})
			]
		}, island.id)
	});
}
//#endregion
//#region src/components/dashboard/HealthRing.tsx
function HealthRing({ value, size = 132, stroke = 12 }) {
	const radius = (size - stroke) / 2;
	const circumference = 2 * Math.PI * radius;
	const offset = circumference - value / 100 * circumference;
	return /* @__PURE__ */ jsxs("div", {
		className: "relative inline-flex items-center justify-center",
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ jsxs("svg", {
			width: size,
			height: size,
			className: "-rotate-90",
			children: [/* @__PURE__ */ jsx("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: "var(--color-muted)",
				strokeWidth: stroke
			}), /* @__PURE__ */ jsx("circle", {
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
		}), /* @__PURE__ */ jsxs("div", {
			className: "absolute inset-0 flex flex-col items-center justify-center",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "font-display text-3xl font-bold leading-none text-foreground",
				children: [value, /* @__PURE__ */ jsx("span", {
					className: "text-base font-semibold text-muted-foreground",
					children: "%"
				})]
			}), /* @__PURE__ */ jsx("span", {
				className: "mt-1 text-[11px] text-muted-foreground",
				children: "saúde geral"
			})]
		})]
	});
}
//#endregion
//#region src/routes/index.tsx?tsr-split=component
var alerts = [
	{
		icon: AlertTriangle,
		tone: "text-warning",
		bg: "bg-warning-soft",
		text: "12 imóveis sem fotos profissionais"
	},
	{
		icon: Clock,
		tone: "text-critical",
		bg: "bg-critical-soft",
		text: "8 leads sem próximo passo há 6h"
	},
	{
		icon: CheckCircle2,
		tone: "text-healthy",
		bg: "bg-healthy-soft",
		text: "Campanha do Instagram com excelente resultado"
	}
];
function Dashboard() {
	const [selectedId, setSelectedId] = useState(null);
	const selected = useMemo(() => islands.find((i) => i.id === selectedId) ?? null, [selectedId]);
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ jsx(Header, {}), /* @__PURE__ */ jsxs("main", {
			className: "mx-auto max-w-7xl px-4 pb-16 sm:px-6",
			children: [/* @__PURE__ */ jsx(FilterBar, {}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ jsx(AlbertHero, {}), /* @__PURE__ */ jsxs("section", {
						"aria-label": "Indicadores por ilha",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "mb-3 flex items-center justify-between",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "font-display text-sm font-semibold text-foreground",
								children: "Ilhas da operação"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: "Toque em uma ilha para ver seus indicadores"
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3",
							children: islands.map((island) => /* @__PURE__ */ jsx(IslandCard, {
								island,
								selected: selected?.id === island.id,
								dimmed: selected !== null && selected.id !== island.id,
								onSelect: () => setSelectedId((cur) => cur === island.id ? null : island.id)
							}, island.id))
						})]
					})]
				}), /* @__PURE__ */ jsxs("aside", {
					className: "space-y-6 lg:sticky lg:top-24 lg:self-start",
					children: [/* @__PURE__ */ jsx(ResumoGeral, {}), selected ? /* @__PURE__ */ jsx(DetailPanel, {
						island: selected,
						onClose: () => setSelectedId(null)
					}) : /* @__PURE__ */ jsx(Alertas, {})]
				})]
			})]
		})]
	});
}
function Header() {
	return /* @__PURE__ */ jsx("header", {
		className: "sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ jsx("span", {
					className: "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground shadow-[var(--shadow-soft)]",
					children: /* @__PURE__ */ jsx(Bot, { className: "h-5 w-5" })
				}), /* @__PURE__ */ jsxs("div", {
					className: "leading-tight",
					children: [/* @__PURE__ */ jsx("p", {
						className: "font-display text-base font-bold tracking-tight text-foreground",
						children: "Cérebro do CRM"
					}), /* @__PURE__ */ jsx("p", {
						className: "hidden text-xs text-muted-foreground sm:block",
						children: "Visão inteligente da sua operação imobiliária"
					})]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-2 sm:gap-3",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground shadow-[var(--shadow-soft)] md:flex",
						children: [
							/* @__PURE__ */ jsx(Search, { className: "h-4 w-4" }),
							/* @__PURE__ */ jsx("span", {
								className: "text-sm",
								children: "Pergunte ao Albert…"
							}),
							/* @__PURE__ */ jsx("kbd", {
								className: "ml-2 rounded-md bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground",
								children: "⌘K"
							})
						]
					}),
					/* @__PURE__ */ jsxs("button", {
						"aria-label": "Notificações",
						className: "relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-foreground",
						children: [/* @__PURE__ */ jsx(Bell, { className: "h-5 w-5" }), /* @__PURE__ */ jsx("span", { className: "absolute right-2 top-2 h-2 w-2 rounded-full bg-critical" })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2 rounded-xl border border-border bg-card py-1.5 pl-1.5 pr-2.5",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground",
								children: "J"
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "hidden leading-tight sm:block",
								children: [/* @__PURE__ */ jsx("p", {
									className: "text-sm font-semibold text-foreground",
									children: "Johan"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-[11px] text-muted-foreground",
									children: "Gestor"
								})]
							}),
							/* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" })
						]
					})
				]
			})]
		})
	});
}
function FilterBar() {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-wrap items-center gap-2 py-6",
		children: [
			/* @__PURE__ */ jsx(FilterChip, {
				icon: /* @__PURE__ */ jsx(Calendar, { className: "h-4 w-4" }),
				label: "01 – 31 Mai, 2025"
			}),
			/* @__PURE__ */ jsx(FilterChip, {
				label: "Todas as unidades",
				caret: true
			}),
			/* @__PURE__ */ jsx(FilterChip, {
				label: "Todas as equipes",
				caret: true
			}),
			/* @__PURE__ */ jsxs("button", {
				className: "ml-auto inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40",
				children: [/* @__PURE__ */ jsx(SlidersHorizontal, { className: "h-4 w-4 text-primary" }), "Filtros"]
			})
		]
	});
}
function FilterChip({ icon, label, caret }) {
	return /* @__PURE__ */ jsxs("button", {
		className: "inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/40",
		children: [
			icon && /* @__PURE__ */ jsx("span", {
				className: "text-primary",
				children: icon
			}),
			label,
			caret && /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" })
		]
	});
}
function AlbertHero() {
	return /* @__PURE__ */ jsx(motion.div, {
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
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "relative shrink-0",
					children: [/* @__PURE__ */ jsx("span", {
						className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.46_0.13_250)] text-primary-foreground shadow-[var(--shadow-island)]",
						children: /* @__PURE__ */ jsx(Bot, { className: "h-7 w-7" })
					}), /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-healthy" })]
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					className: "font-display text-lg font-bold text-foreground",
					children: "Bom dia, Johan! 👋"
				}), /* @__PURE__ */ jsxs("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Sua operação está",
						" ",
						/* @__PURE__ */ jsxs("span", {
							className: "font-semibold text-healthy",
							children: [overview.health, "% saudável"]
						}),
						" hoje."
					]
				})] })]
			}), /* @__PURE__ */ jsxs("button", {
				className: "inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5",
				children: ["Ver diagnóstico completo", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
			})]
		})
	});
}
function ResumoGeral() {
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]",
		children: [
			/* @__PURE__ */ jsx("h3", {
				className: "font-display text-sm font-semibold text-foreground",
				children: "Resumo geral"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-4 flex flex-col items-center",
				children: /* @__PURE__ */ jsx(HealthRing, { value: overview.health })
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-5 space-y-2.5",
				children: [
					/* @__PURE__ */ jsx(LegendRow, {
						color: "bg-healthy",
						label: "áreas saudáveis",
						value: overview.healthy
					}),
					/* @__PURE__ */ jsx(LegendRow, {
						color: "bg-warning",
						label: "áreas em atenção",
						value: overview.attention
					}),
					/* @__PURE__ */ jsx(LegendRow, {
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
	return /* @__PURE__ */ jsxs("div", {
		className: "flex items-center justify-between text-sm",
		children: [/* @__PURE__ */ jsxs("span", {
			className: "flex items-center gap-2 text-muted-foreground",
			children: [/* @__PURE__ */ jsx("span", { className: `h-2.5 w-2.5 rounded-full ${color}` }), label]
		}), /* @__PURE__ */ jsx("span", {
			className: "font-semibold text-foreground",
			children: value
		})]
	});
}
function Alertas() {
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ jsx("h3", {
					className: "font-display text-sm font-semibold text-foreground",
					children: "Alertas"
				}), /* @__PURE__ */ jsx("span", {
					className: "rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground",
					children: alerts.length
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-4 space-y-3",
				children: alerts.map((a) => {
					const Icon = a.icon;
					return /* @__PURE__ */ jsxs("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${a.bg} ${a.tone}`,
							children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" })
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm leading-snug text-foreground",
							children: a.text
						})]
					}, a.text);
				})
			}),
			/* @__PURE__ */ jsxs("button", {
				className: "mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:opacity-80",
				children: ["Ver todos os alertas", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
			})
		]
	});
}
//#endregion
export { Dashboard as component };
