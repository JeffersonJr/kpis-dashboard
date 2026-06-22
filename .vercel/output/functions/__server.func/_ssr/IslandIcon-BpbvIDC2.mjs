import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/IslandIcon-BpbvIDC2.js
var import_jsx_runtime = require_jsx_runtime();
/** Reusable SVG defs for gradient + drop-shadow */
function Defs({ id, from, to, mid, glowColor }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
		id: `grad-${id}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "0%",
				stopColor: from
			}),
			mid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "50%",
				stopColor: mid
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "100%",
				stopColor: to
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("filter", {
		id: `glow-${id}`,
		x: "-25%",
		y: "-25%",
		width: "150%",
		height: "150%",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("feDropShadow", {
			dx: "0",
			dy: "1.5",
			stdDeviation: "2.5",
			floodColor: glowColor,
			floodOpacity: "0.5"
		})
	})] });
}
function IslandIcon({ id, className = "h-6 w-6", isHovered = false }) {
	const floatAnim = {
		animate: isHovered ? { y: [
			0,
			-2.5,
			0
		] } : {},
		transition: {
			duration: 1.2,
			repeat: Infinity,
			ease: "easeInOut"
		}
	};
	switch (id) {
		case "captacao": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.svg, {
			viewBox: "0 0 24 24",
			className,
			fill: "none",
			strokeWidth: "1.8",
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Defs, {
					id: "captacao",
					from: "#fbbf24",
					mid: "#f59e0b",
					to: "#ea580c",
					glowColor: "#f59e0b"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M3 11.5L12 4l9 7.5V21H3V11.5z",
					fill: "url(#grad-captacao)",
					fillOpacity: "0.12",
					stroke: "url(#grad-captacao)",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					filter: "url(#glow-captacao)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M9 21V15h6v6",
					stroke: "url(#grad-captacao)",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M12 4L3 11.5M12 4l9 7.5",
					stroke: "url(#grad-captacao)",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "12",
					cy: "13",
					r: "1.2",
					fill: "#f59e0b"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
					cx: "19",
					cy: "4",
					r: "1.5",
					fill: "#fbbf24",
					animate: isHovered ? {
						scale: [
							1,
							1.5,
							1
						],
						opacity: [
							1,
							.5,
							1
						]
					} : {},
					transition: {
						duration: 1,
						repeat: Infinity
					}
				})
			]
		});
		case "redes": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			className: `flex items-center gap-0.5 ${className}`,
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					className: "h-5 w-5 flex-shrink-0",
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
									offset: "35%",
									stopColor: "#dc2743"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "70%",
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
							rx: "7",
							fill: "url(#ig-grad)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "5.5",
							y: "5.5",
							width: "13",
							height: "13",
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
							cx: "16.8",
							cy: "7.2",
							r: "0.9",
							fill: "white"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					className: "h-5 w-5 flex-shrink-0",
					fill: "currentColor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "24",
						height: "24",
						rx: "7",
						fill: "#0A66C2"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M8 19H5.5V10H8v9zM6.75 8.75a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM19 19h-2.5v-4.4c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.68 1.14-1.68 2.32V19h-2.5V10h2.4v1.23h.04c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.67 3 3.83V19z",
						fill: "white"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 24 24",
					className: "h-5 w-5 flex-shrink-0",
					fill: "currentColor",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						width: "24",
						height: "24",
						rx: "7",
						fill: "#1877F2"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M14.2 13H16l.5-3h-2.3V8.5c0-.9.2-1.5 1.4-1.5H16.5V4.1C16.1 4 15 3.9 13.8 3.9c-2.4 0-4 1.5-4 4.3V10H7.5v3H9.8v8h3V13h2.4V13z",
						fill: "white"
					})]
				})
			]
		});
		case "anuncios": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.svg, {
			viewBox: "0 0 24 24",
			className,
			fill: "none",
			strokeWidth: "1.8",
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Defs, {
					id: "anuncios",
					from: "#a855f7",
					mid: "#ec4899",
					to: "#f43f5e",
					glowColor: "#ec4899"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M3 11v2a1 1 0 001 1h3l5 4V6L7 10H4a1 1 0 00-1 1z",
					fill: "url(#grad-anuncios)",
					fillOpacity: "0.15",
					stroke: "url(#grad-anuncios)",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					filter: "url(#glow-anuncios)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.path, {
					d: "M16 8.5a4.5 4.5 0 010 7",
					stroke: "url(#grad-anuncios)",
					strokeLinecap: "round",
					strokeWidth: "1.6",
					animate: isHovered ? { opacity: [
						1,
						.3,
						1
					] } : { opacity: 1 },
					transition: {
						duration: .8,
						repeat: Infinity
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.path, {
					d: "M19 6a8 8 0 010 12",
					stroke: "#a855f7",
					strokeLinecap: "round",
					strokeWidth: "1.4",
					animate: isHovered ? { opacity: [
						.6,
						.1,
						.6
					] } : { opacity: .6 },
					transition: {
						duration: .8,
						repeat: Infinity,
						delay: .2
					}
				})
			]
		});
		case "pessoas": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.svg, {
			viewBox: "0 0 24 24",
			className,
			fill: "none",
			strokeWidth: "1.8",
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Defs, {
					id: "pessoas",
					from: "#0ea5e9",
					mid: "#0d9488",
					to: "#10b981",
					glowColor: "#0d9488"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "9",
					cy: "7",
					r: "4",
					fill: "url(#grad-pessoas)",
					fillOpacity: "0.15",
					stroke: "url(#grad-pessoas)",
					filter: "url(#glow-pessoas)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M1 22v-2a7 7 0 017-7h4a7 7 0 017 7v2",
					stroke: "url(#grad-pessoas)",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.g, {
					animate: isHovered ? {
						opacity: 1,
						x: 0
					} : {
						opacity: .5,
						x: 1
					},
					transition: { duration: .3 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "18.5",
						cy: "7",
						r: "2.5",
						stroke: "#10b981",
						strokeWidth: "1.5",
						fill: "#10b981",
						fillOpacity: "0.1"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M23 22v-1.5a4.5 4.5 0 00-3-4.24",
						stroke: "#10b981",
						strokeWidth: "1.5",
						strokeLinecap: "round"
					})]
				})
			]
		});
		case "jornada": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.svg, {
			viewBox: "0 0 24 24",
			className,
			fill: "none",
			strokeWidth: "1.8",
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Defs, {
					id: "jornada",
					from: "#22d3ee",
					mid: "#06b6d4",
					to: "#2563eb",
					glowColor: "#06b6d4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.path, {
					d: "M5 17C5 17 7 14 12 14s7 3 7 3",
					stroke: "url(#grad-jornada)",
					strokeLinecap: "round",
					strokeDasharray: "12",
					strokeDashoffset: isHovered ? "0" : "12",
					style: { transition: "stroke-dashoffset 0.6s ease" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "5",
					cy: "8",
					r: "3.5",
					fill: "#22d3ee",
					fillOpacity: "0.2",
					stroke: "#22d3ee",
					strokeWidth: "1.6",
					filter: "url(#glow-jornada)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "12",
					cy: "5",
					r: "3.5",
					fill: "#06b6d4",
					fillOpacity: "0.2",
					stroke: "#06b6d4",
					strokeWidth: "1.6",
					filter: "url(#glow-jornada)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "19",
					cy: "8",
					r: "3.5",
					fill: "#2563eb",
					fillOpacity: "0.2",
					stroke: "#2563eb",
					strokeWidth: "1.6",
					filter: "url(#glow-jornada)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "5",
					cy: "8",
					r: "1.5",
					fill: "#22d3ee"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "12",
					cy: "5",
					r: "1.5",
					fill: "#06b6d4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
					cx: "19",
					cy: "8",
					r: "1.5",
					fill: "#2563eb",
					animate: isHovered ? { scale: [
						1,
						1.6,
						1
					] } : {},
					transition: {
						duration: .8,
						repeat: Infinity
					}
				})
			]
		});
		case "financeiro": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.svg, {
			viewBox: "0 0 24 24",
			className,
			fill: "none",
			strokeWidth: "1.8",
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Defs, {
					id: "financeiro",
					from: "#34d399",
					mid: "#059669",
					to: "#16a34a",
					glowColor: "#059669"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "2",
					y: "5",
					width: "20",
					height: "14",
					rx: "3",
					fill: "url(#grad-financeiro)",
					fillOpacity: "0.12",
					stroke: "url(#grad-financeiro)",
					filter: "url(#glow-financeiro)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M2 9h20",
					stroke: "url(#grad-financeiro)",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "14",
					y: "12",
					width: "6",
					height: "4",
					rx: "2",
					fill: "url(#grad-financeiro)",
					fillOpacity: "0.25",
					stroke: "url(#grad-financeiro)",
					strokeWidth: "1.3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
					cx: "17",
					cy: "14",
					r: "1.2",
					fill: "#f59e0b",
					animate: isHovered ? {
						scale: [
							1,
							1.4,
							1
						],
						opacity: [
							1,
							.7,
							1
						]
					} : {},
					transition: {
						duration: .7,
						repeat: Infinity
					}
				})
			]
		});
		case "mercado": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.svg, {
			viewBox: "0 0 24 24",
			className,
			fill: "none",
			strokeWidth: "1.8",
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Defs, {
					id: "mercado",
					from: "#818cf8",
					mid: "#4f46e5",
					to: "#3b82f6",
					glowColor: "#4f46e5"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M3 3v18h18",
					stroke: "#3b82f6",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					strokeWidth: "1.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "6",
					y: "14",
					width: "3",
					height: "7",
					rx: "1",
					fill: "url(#grad-mercado)",
					fillOpacity: "0.3",
					stroke: "url(#grad-mercado)",
					strokeWidth: "1.3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "11",
					y: "9",
					width: "3",
					height: "12",
					rx: "1",
					fill: "url(#grad-mercado)",
					fillOpacity: "0.5",
					stroke: "url(#grad-mercado)",
					strokeWidth: "1.3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.rect, {
					x: "16",
					y: "4",
					width: "3",
					height: "17",
					rx: "1",
					fill: "url(#grad-mercado)",
					fillOpacity: "0.7",
					stroke: "url(#grad-mercado)",
					strokeWidth: "1.3",
					filter: "url(#glow-mercado)",
					animate: isHovered ? { y: [
						4,
						2,
						4
					] } : {},
					transition: {
						duration: .8,
						repeat: Infinity
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.path, {
					d: "M6 16L11 11l5 4 4-6",
					stroke: "#f43f5e",
					strokeWidth: "1.6",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					animate: isHovered ? { strokeDashoffset: [20, 0] } : {},
					style: { strokeDasharray: 20 },
					transition: { duration: .6 }
				})
			]
		});
		case "qualidade": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.svg, {
			viewBox: "0 0 24 24",
			className,
			fill: "none",
			strokeWidth: "1.8",
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Defs, {
					id: "qualidade",
					from: "#fbbf24",
					mid: "#f59e0b",
					to: "#d97706",
					glowColor: "#fbbf24"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.polygon, {
					points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
					stroke: "url(#grad-qualidade)",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					fill: "url(#grad-qualidade)",
					fillOpacity: isHovered ? .35 : .12,
					filter: "url(#glow-qualidade)",
					animate: isHovered ? { rotate: [
						0,
						6,
						-6,
						0
					] } : {},
					transition: { duration: .6 },
					style: { transformOrigin: "12px 12px" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
					cx: "12",
					cy: "12",
					r: "2",
					fill: "#fbbf24",
					animate: isHovered ? {
						scale: [
							1,
							1.5,
							1
						],
						opacity: [
							.8,
							.3,
							.8
						]
					} : {},
					transition: {
						duration: .8,
						repeat: Infinity
					}
				})
			]
		});
		case "contratos": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.svg, {
			viewBox: "0 0 24 24",
			className,
			fill: "none",
			strokeWidth: "1.8",
			...floatAnim,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Defs, {
					id: "contratos",
					from: "#fb7185",
					mid: "#f43f5e",
					to: "#be123c",
					glowColor: "#f43f5e"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8L14 2z",
					fill: "url(#grad-contratos)",
					fillOpacity: "0.12",
					stroke: "url(#grad-contratos)",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					filter: "url(#glow-contratos)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
					points: "14 2 14 8 20 8",
					stroke: "#fb7185",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M8 13h8",
					stroke: "url(#grad-contratos)",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M8 17h5",
					stroke: "url(#grad-contratos)",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.circle, {
					cx: "18",
					cy: "17",
					r: "2",
					fill: "#f43f5e",
					fillOpacity: "0.8",
					animate: isHovered ? {
						scale: [
							1,
							0,
							1
						],
						opacity: [
							1,
							0,
							1
						]
					} : {},
					transition: {
						duration: .5,
						repeat: Infinity,
						delay: .2
					}
				})
			]
		});
		default: return null;
	}
}
//#endregion
export { IslandIcon as t };
