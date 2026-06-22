import "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
function IslandIcon({ id, className = "h-6 w-6", isHovered = false }) {
	const hoverClass = isHovered ? "scale-110 rotate-3 transition-transform duration-300" : "transition-transform duration-300";
	switch (id) {
		case "captacao": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative flex items-center justify-center ${hoverClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className,
				fill: "none",
				strokeWidth: "2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "captacao-grad",
						x1: "0",
						y1: "0",
						x2: "1",
						y2: "1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#fbbf24"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#f59e0b"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#ea580c"
							}),
							" "
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "glow-captacao",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "140%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "0",
							dy: "2",
							stdDeviation: "2",
							floodColor: "#f59e0b",
							floodOpacity: "0.4"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M3 21h18M3 10h18M5 10V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M10 21V14a2 2 0 0 1 4 0v7",
						stroke: "url(#captacao-grad)",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						filter: "url(#glow-captacao)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "8",
						y: "7",
						width: "2",
						height: "2",
						rx: "0.5",
						fill: "#f59e0b"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "14",
						y: "7",
						width: "2",
						height: "2",
						rx: "0.5",
						fill: "#ea580c"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "12",
						cy: "17",
						r: "1.5",
						fill: "#ea580c"
					})
				]
			})
		});
		case "redes": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center gap-1 p-0.5 ${hoverClass}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					className: "h-5 w-5 rounded-md shadow-[0_2px_8px_rgba(236,72,153,0.3)] transition-transform duration-300 hover:scale-115",
					fill: "none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: "ig-grad",
							x1: "0",
							y1: "1",
							x2: "1",
							y2: "0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#f09433"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "25%",
									stopColor: "#e6683c"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "50%",
									stopColor: "#dc2743"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "75%",
									stopColor: "#cc2366"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#bc1888"
								})
							]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							width: "24",
							height: "24",
							rx: "6",
							fill: "url(#ig-grad)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "5",
							y: "5",
							width: "14",
							height: "14",
							rx: "4",
							stroke: "white",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "12",
							cy: "12",
							r: "3",
							stroke: "white",
							strokeWidth: "1.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "16.5",
							cy: "7.5",
							r: "0.75",
							fill: "white"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					className: "h-5 w-5 rounded-md shadow-[0_2px_8px_rgba(0,119,181,0.3)] transition-transform duration-300 hover:scale-115",
					fill: "currentColor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "24",
						height: "24",
						rx: "6",
						fill: "#0077B5"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M19 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476V19zM6.5 6.5C5.534 6.5 4.75 5.716 4.75 4.75S5.534 3 6.5 3s1.75.784 1.75 1.75S7.466 6.5 6.5 6.5zM8 19H5V8h3v11z",
						fill: "white"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					className: "h-5 w-5 rounded-md shadow-[0_2px_8px_rgba(24,119,242,0.3)] transition-transform duration-300 hover:scale-115",
					fill: "currentColor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "24",
						height: "24",
						rx: "6",
						fill: "#1877F2"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M14 14.5h3l-.5-3.5h-2.5V8.8c0-.9.2-1.3 1.2-1.3h1.3V4.3c-.6-.1-1.8-.3-2.9-.3-3 0-4.6 1.7-4.6 4.7v2.3H7v3.5h2.5V20h4.5v-5.5z",
						fill: "white"
					})]
				})
			]
		});
		case "anuncios": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative flex items-center justify-center ${hoverClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className,
				fill: "none",
				strokeWidth: "2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "anuncios-grad",
						x1: "0",
						y1: "0",
						x2: "1",
						y2: "1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#a855f7"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#ec4899"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#f43f5e"
							}),
							" "
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "glow-anuncios",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "140%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "0",
							dy: "2",
							stdDeviation: "2",
							floodColor: "#ec4899",
							floodOpacity: "0.4"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3",
						stroke: "url(#anuncios-grad)",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						filter: "url(#glow-anuncios)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M12 6a3 3 0 0 1 3 3",
						stroke: "#ec4899",
						strokeWidth: "1.5",
						strokeLinecap: "round",
						className: isHovered ? "animate-ping" : ""
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M12 3a6 6 0 0 1 6 6",
						stroke: "#a855f7",
						strokeWidth: "1.5",
						strokeLinecap: "round",
						className: isHovered ? "animate-pulse" : ""
					})
				]
			})
		});
		case "pessoas": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative flex items-center justify-center ${hoverClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className,
				fill: "none",
				strokeWidth: "2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "pessoas-grad",
						x1: "0",
						y1: "0",
						x2: "1",
						y2: "1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#0ea5e9"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#0d9488"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#10b981"
							}),
							" "
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "glow-pessoas",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "140%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "0",
							dy: "2",
							stdDeviation: "2",
							floodColor: "#0d9488",
							floodOpacity: "0.4"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
						stroke: "url(#pessoas-grad)",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						filter: "url(#glow-pessoas)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
						stroke: "#10b981",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				]
			})
		});
		case "jornada": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative flex items-center justify-center ${hoverClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className,
				fill: "none",
				strokeWidth: "2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "jornada-grad",
						x1: "0",
						y1: "0",
						x2: "1",
						y2: "1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#22d3ee"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#06b6d4"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#2563eb"
							}),
							" "
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "glow-jornada",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "140%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "0",
							dy: "2",
							stdDeviation: "2",
							floodColor: "#06b6d4",
							floodOpacity: "0.4"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M9 18l6-6-6-6",
						stroke: "url(#jornada-grad)",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						filter: "url(#glow-jornada)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "9",
						cy: "6",
						r: "3",
						stroke: "#22d3ee",
						fill: "#22d3ee",
						fillOpacity: "0.1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "15",
						cy: "12",
						r: "3",
						stroke: "#2563eb",
						fill: "#2563eb",
						fillOpacity: "0.1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "9",
						cy: "18",
						r: "3",
						stroke: "url(#jornada-grad)",
						fill: "#06b6d4",
						fillOpacity: "0.1"
					})
				]
			})
		});
		case "financeiro": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative flex items-center justify-center ${hoverClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className,
				fill: "none",
				strokeWidth: "2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "financeiro-grad",
						x1: "0",
						y1: "0",
						x2: "1",
						y2: "1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#34d399"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#059669"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#16a34a"
							}),
							" "
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "glow-financeiro",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "140%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "0",
							dy: "2",
							stdDeviation: "2",
							floodColor: "#059669",
							floodOpacity: "0.4"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h14v4",
						stroke: "url(#financeiro-grad)",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						filter: "url(#glow-financeiro)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M4 6v12a2 2 0 0 0 2 2h14v-4M18 12a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4v-6h-4z",
						stroke: "#059669",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "18",
						cy: "15",
						r: "1.5",
						fill: "#f59e0b"
					})
				]
			})
		});
		case "mercado": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative flex items-center justify-center ${hoverClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className,
				fill: "none",
				strokeWidth: "2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "mercado-grad",
						x1: "0",
						y1: "0",
						x2: "1",
						y2: "1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#818cf8"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#4f46e5"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#3b82f6"
							}),
							" "
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "glow-mercado",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "140%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "0",
							dy: "2",
							stdDeviation: "2",
							floodColor: "#4f46e5",
							floodOpacity: "0.4"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M18 20V10M12 20V4M6 20v-6",
						stroke: "url(#mercado-grad)",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						filter: "url(#glow-mercado)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M3 3v18h18",
						stroke: "#3b82f6",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
						points: "4 15 9 10 14 13 20 6",
						stroke: "#ef4444",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						className: isHovered ? "translate-y-[-1px] transition-transform duration-300" : ""
					})
				]
			})
		});
		case "qualidade": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative flex items-center justify-center ${hoverClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className,
				fill: "none",
				strokeWidth: "2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "qualidade-grad",
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#fbbf24"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "50%",
							stopColor: "#f59e0b"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#d97706"
						}),
						" "
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
					id: "glow-qualidade",
					x: "-20%",
					y: "-20%",
					width: "140%",
					height: "140%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
						dx: "0",
						dy: "2",
						stdDeviation: "3",
						floodColor: "#fbbf24",
						floodOpacity: "0.5"
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
					stroke: "url(#qualidade-grad)",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					fill: isHovered ? "url(#qualidade-grad)" : "rgba(251, 191, 36, 0.15)",
					filter: "url(#glow-qualidade)"
				})]
			})
		});
		case "contratos": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `relative flex items-center justify-center ${hoverClass}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				className,
				fill: "none",
				strokeWidth: "2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "contratos-grad",
						x1: "0",
						y1: "0",
						x2: "1",
						y2: "1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#fb7185"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "50%",
								stopColor: "#f43f5e"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#be123c"
							}),
							" "
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
						id: "glow-contratos",
						x: "-20%",
						y: "-20%",
						width: "140%",
						height: "140%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
							dx: "0",
							dy: "2",
							stdDeviation: "2",
							floodColor: "#f43f5e",
							floodOpacity: "0.4"
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",
						stroke: "url(#contratos-grad)",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						filter: "url(#glow-contratos)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
						points: "14 2 14 8 20 8",
						stroke: "#fb7185"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M8 13h6M8 17h4",
						stroke: "url(#contratos-grad)",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				]
			})
		});
		default: return null;
	}
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
export { cn as n, IslandIcon as t };
