import { motion } from "framer-motion";

interface IslandIconProps {
  id: string;
  className?: string;
  isHovered?: boolean;
}

/** Reusable SVG defs for gradient + drop-shadow */
function Defs({
  id,
  from,
  to,
  mid,
  glowColor,
}: {
  id: string;
  from: string;
  to: string;
  mid?: string;
  glowColor: string;
}) {
  return (
    <defs>
      <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={from} />
        {mid && <stop offset="50%" stopColor={mid} />}
        <stop offset="100%" stopColor={to} />
      </linearGradient>
      <filter id={`glow-${id}`} x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="1.5" stdDeviation="2.5" floodColor={glowColor} floodOpacity="0.5" />
      </filter>
    </defs>
  );
}

export function IslandIcon({ id, className = "h-6 w-6", isHovered = false }: IslandIconProps) {
  const floatAnim = {
    animate: isHovered ? { y: [0, -2.5, 0] } : {},
    transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut" as const },
  };

  switch (id) {
    case "captacao":
      return (
        <motion.svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          strokeWidth="1.8"
          {...floatAnim}
        >
          <Defs id="captacao" from="#fbbf24" mid="#f59e0b" to="#ea580c" glowColor="#f59e0b" />
          {/* House */}
          <path
            d="M3 11.5L12 4l9 7.5V21H3V11.5z"
            fill="url(#grad-captacao)"
            fillOpacity="0.12"
            stroke="url(#grad-captacao)"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow-captacao)"
          />
          <path
            d="M9 21V15h6v6"
            stroke="url(#grad-captacao)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 4L3 11.5M12 4l9 7.5"
            stroke="url(#grad-captacao)"
            strokeLinecap="round"
          />
          {/* Key sparkle */}
          <circle cx="12" cy="13" r="1.2" fill="#f59e0b" />
          <motion.circle
            cx="19"
            cy="4"
            r="1.5"
            fill="#fbbf24"
            animate={isHovered ? { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.svg>
      );

    case "redes":
      return (
        <motion.div className={`flex items-center gap-0.5 ${className}`} {...floatAnim}>
          {/* Instagram */}
          <svg viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0" fill="none">
            <defs>
              <linearGradient id="ig-grad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#f09433" />
                <stop offset="35%" stopColor="#dc2743" />
                <stop offset="70%" stopColor="#cc2366" />
                <stop offset="100%" stopColor="#bc1888" />
              </linearGradient>
            </defs>
            <rect width="24" height="24" rx="7" fill="url(#ig-grad)" />
            <rect x="5.5" y="5.5" width="13" height="13" rx="4" stroke="white" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="1.5" />
            <circle cx="16.8" cy="7.2" r="0.9" fill="white" />
          </svg>
          {/* LinkedIn */}
          <svg viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0" fill="currentColor">
            <rect width="24" height="24" rx="7" fill="#0A66C2" />
            <path
              d="M8 19H5.5V10H8v9zM6.75 8.75a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM19 19h-2.5v-4.4c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.68 1.14-1.68 2.32V19h-2.5V10h2.4v1.23h.04c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.67 3 3.83V19z"
              fill="white"
            />
          </svg>
          {/* Facebook */}
          <svg viewBox="0 0 24 24" className="h-5 w-5 flex-shrink-0" fill="currentColor">
            <rect width="24" height="24" rx="7" fill="#1877F2" />
            <path
              d="M14.2 13H16l.5-3h-2.3V8.5c0-.9.2-1.5 1.4-1.5H16.5V4.1C16.1 4 15 3.9 13.8 3.9c-2.4 0-4 1.5-4 4.3V10H7.5v3H9.8v8h3V13h2.4V13z"
              fill="white"
            />
          </svg>
        </motion.div>
      );

    case "anuncios":
      return (
        <motion.svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.8" {...floatAnim}>
          <Defs id="anuncios" from="#a855f7" mid="#ec4899" to="#f43f5e" glowColor="#ec4899" />
          {/* Megaphone body */}
          <path
            d="M3 11v2a1 1 0 001 1h3l5 4V6L7 10H4a1 1 0 00-1 1z"
            fill="url(#grad-anuncios)"
            fillOpacity="0.15"
            stroke="url(#grad-anuncios)"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow-anuncios)"
          />
          {/* Sound waves */}
          <motion.path
            d="M16 8.5a4.5 4.5 0 010 7"
            stroke="url(#grad-anuncios)"
            strokeLinecap="round"
            strokeWidth="1.6"
            animate={isHovered ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
          <motion.path
            d="M19 6a8 8 0 010 12"
            stroke="#a855f7"
            strokeLinecap="round"
            strokeWidth="1.4"
            animate={isHovered ? { opacity: [0.6, 0.1, 0.6] } : { opacity: 0.6 }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
          />
        </motion.svg>
      );

    case "pessoas":
      return (
        <motion.svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.8" {...floatAnim}>
          <Defs id="pessoas" from="#0ea5e9" mid="#0d9488" to="#10b981" glowColor="#0d9488" />
          {/* Main person */}
          <circle
            cx="9"
            cy="7"
            r="4"
            fill="url(#grad-pessoas)"
            fillOpacity="0.15"
            stroke="url(#grad-pessoas)"
            filter="url(#glow-pessoas)"
          />
          <path
            d="M1 22v-2a7 7 0 017-7h4a7 7 0 017 7v2"
            stroke="url(#grad-pessoas)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Secondary person — fades in on hover */}
          <motion.g
            animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0.5, x: 1 }}
            transition={{ duration: 0.3 }}
          >
            <circle cx="18.5" cy="7" r="2.5" stroke="#10b981" strokeWidth="1.5" fill="#10b981" fillOpacity="0.1" />
            <path d="M23 22v-1.5a4.5 4.5 0 00-3-4.24" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>
        </motion.svg>
      );

    case "jornada":
      return (
        <motion.svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.8" {...floatAnim}>
          <Defs id="jornada" from="#22d3ee" mid="#06b6d4" to="#2563eb" glowColor="#06b6d4" />
          {/* Path line */}
          <motion.path
            d="M5 17C5 17 7 14 12 14s7 3 7 3"
            stroke="url(#grad-jornada)"
            strokeLinecap="round"
            strokeDasharray="12"
            strokeDashoffset={isHovered ? "0" : "12"}
            style={{ transition: "stroke-dashoffset 0.6s ease" }}
          />
          {/* Stage circles */}
          <circle cx="5" cy="8" r="3.5" fill="#22d3ee" fillOpacity="0.2" stroke="#22d3ee" strokeWidth="1.6" filter="url(#glow-jornada)" />
          <circle cx="12" cy="5" r="3.5" fill="#06b6d4" fillOpacity="0.2" stroke="#06b6d4" strokeWidth="1.6" filter="url(#glow-jornada)" />
          <circle cx="19" cy="8" r="3.5" fill="#2563eb" fillOpacity="0.2" stroke="#2563eb" strokeWidth="1.6" filter="url(#glow-jornada)" />
          {/* Dots */}
          <circle cx="5" cy="8" r="1.5" fill="#22d3ee" />
          <circle cx="12" cy="5" r="1.5" fill="#06b6d4" />
          <motion.circle
            cx="19"
            cy="8"
            r="1.5"
            fill="#2563eb"
            animate={isHovered ? { scale: [1, 1.6, 1] } : {}}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </motion.svg>
      );

    case "financeiro":
      return (
        <motion.svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.8" {...floatAnim}>
          <Defs id="financeiro" from="#34d399" mid="#059669" to="#16a34a" glowColor="#059669" />
          {/* Wallet */}
          <rect
            x="2"
            y="5"
            width="20"
            height="14"
            rx="3"
            fill="url(#grad-financeiro)"
            fillOpacity="0.12"
            stroke="url(#grad-financeiro)"
            filter="url(#glow-financeiro)"
          />
          <path d="M2 9h20" stroke="url(#grad-financeiro)" strokeWidth="1.5" />
          {/* Coin pocket */}
          <rect x="14" y="12" width="6" height="4" rx="2" fill="url(#grad-financeiro)" fillOpacity="0.25" stroke="url(#grad-financeiro)" strokeWidth="1.3" />
          {/* Coin */}
          <motion.circle
            cx="17"
            cy="14"
            r="1.2"
            fill="#f59e0b"
            animate={isHovered ? { scale: [1, 1.4, 1], opacity: [1, 0.7, 1] } : {}}
            transition={{ duration: 0.7, repeat: Infinity }}
          />
        </motion.svg>
      );

    case "mercado":
      return (
        <motion.svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.8" {...floatAnim}>
          <Defs id="mercado" from="#818cf8" mid="#4f46e5" to="#3b82f6" glowColor="#4f46e5" />
          {/* Axes */}
          <path d="M3 3v18h18" stroke="#3b82f6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          {/* Bars */}
          <rect x="6" y="14" width="3" height="7" rx="1" fill="url(#grad-mercado)" fillOpacity="0.3" stroke="url(#grad-mercado)" strokeWidth="1.3" />
          <rect x="11" y="9" width="3" height="12" rx="1" fill="url(#grad-mercado)" fillOpacity="0.5" stroke="url(#grad-mercado)" strokeWidth="1.3" />
          <motion.rect
            x="16"
            y="4"
            width="3"
            height="17"
            rx="1"
            fill="url(#grad-mercado)"
            fillOpacity="0.7"
            stroke="url(#grad-mercado)"
            strokeWidth="1.3"
            filter="url(#glow-mercado)"
            animate={isHovered ? { y: [4, 2, 4] } : {}}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
          {/* Trend arrow */}
          <motion.path
            d="M6 16L11 11l5 4 4-6"
            stroke="#f43f5e"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={isHovered ? { strokeDashoffset: [20, 0] } : {}}
            style={{ strokeDasharray: 20 }}
            transition={{ duration: 0.6 }}
          />
        </motion.svg>
      );

    case "qualidade":
      return (
        <motion.svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.8" {...floatAnim}>
          <Defs id="qualidade" from="#fbbf24" mid="#f59e0b" to="#d97706" glowColor="#fbbf24" />
          <motion.polygon
            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            stroke="url(#grad-qualidade)"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="url(#grad-qualidade)"
            fillOpacity={isHovered ? 0.35 : 0.12}
            filter="url(#glow-qualidade)"
            animate={isHovered ? { rotate: [0, 6, -6, 0] } : {}}
            transition={{ duration: 0.6 }}
            style={{ transformOrigin: "12px 12px" }}
          />
          {/* Inner sparkle */}
          <motion.circle
            cx="12"
            cy="12"
            r="2"
            fill="#fbbf24"
            animate={isHovered ? { scale: [1, 1.5, 1], opacity: [0.8, 0.3, 0.8] } : {}}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        </motion.svg>
      );

    case "contratos":
      return (
        <motion.svg viewBox="0 0 24 24" className={className} fill="none" strokeWidth="1.8" {...floatAnim}>
          <Defs id="contratos" from="#fb7185" mid="#f43f5e" to="#be123c" glowColor="#f43f5e" />
          {/* Document */}
          <path
            d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8L14 2z"
            fill="url(#grad-contratos)"
            fillOpacity="0.12"
            stroke="url(#grad-contratos)"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow-contratos)"
          />
          <polyline points="14 2 14 8 20 8" stroke="#fb7185" strokeLinecap="round" strokeLinejoin="round" />
          {/* Lines */}
          <path d="M8 13h8" stroke="url(#grad-contratos)" strokeLinecap="round" />
          <path d="M8 17h5" stroke="url(#grad-contratos)" strokeLinecap="round" />
          {/* Pen / signature sparkle */}
          <motion.circle
            cx="18"
            cy="17"
            r="2"
            fill="#f43f5e"
            fillOpacity="0.8"
            animate={isHovered ? { scale: [1, 0, 1], opacity: [1, 0, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
          />
        </motion.svg>
      );

    default:
      return null;
  }
}
