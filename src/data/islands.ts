import {
  Building2,
  Share2,
  Megaphone,
  Users,
  Route as RouteIcon,
  Wallet,
  LineChart,
  Star,
  FileSignature,
  type LucideIcon,
} from "lucide-react";

export type HealthStatus = "saudavel" | "atencao" | "critico";

// Standardized tag thresholds:
// Saudável (success)  → 90% – 100%
// Atenção  (warning)  → 60% – 89%
// Alerta   (critical) →  0% – 59%
export function getHealthStatus(health: number): HealthStatus {
  if (health >= 90) return "saudavel";
  if (health >= 60) return "atencao";
  return "critico";
}

export interface DetailMetric {
  label: string;
  value: string;
  trend?: number;
}

export interface Island {
  id: string;
  name: string;
  icon: LucideIcon;
  value: string;
  unit: string;
  trend: number;
  health: number;
  status: HealthStatus;
  insight: string;
  spark: number[];
  metrics: DetailMetric[];
  warnings?: string[];
  suggestions?: string[]; // parallel array: suggestion[i] fixes warning[i]
}

export const islands: Island[] = [
  {
    id: "captacao",
    name: "Captação de Imóveis",
    icon: Building2,
    value: "1.432",
    unit: "imóveis ativos",
    trend: 24,
    health: 89,
    status: "atencao",
    insight: "Captação acima da meta mensal, com forte entrada de imóveis exclusivos.",
    spark: [980, 1040, 1110, 1180, 1250, 1340, 1432],
    metrics: [
      { label: "Novos no mês", value: "186", trend: 24 },
      { label: "Exclusivos", value: "742" },
      { label: "Tempo médio de captação", value: "9 dias", trend: -8 },
    ],
    warnings: [
      "12 imóveis sem fotos profissionais na carteira",
      "3 captações pendentes de validação de certidões judiciais",
      "Taxa de captação na Região Norte caiu 5%"
    ],
    suggestions: [
      "Agende sessão fotográfica com parceiro credenciado esta semana",
      "Acione o jurídico para concluir as certidões pendentes em até 48h",
      "Reforce prospecção ativa na Região Norte com meta de +10 imóveis/mês"
    ],
  },
  {
    id: "redes",
    name: "Redes Sociais",
    icon: Share2,
    value: "24.521",
    unit: "seguidores totais",
    trend: -8,
    health: 76,
    status: "atencao",
    insight: "Engajamento estável, mas o ritmo de novos seguidores desacelerou.",
    spark: [21800, 22400, 22900, 23300, 23800, 24100, 24521],
    metrics: [
      { label: "Engajamento médio", value: "4,1%", trend: -3 },
      { label: "Novos seguidores", value: "1.821", trend: -8 },
      { label: "Alcance (30d)", value: "318 mil", trend: 12 },
    ],
    warnings: [
      "Queda de 12% no alcance orgânico no Instagram",
      "Demora média de 24h para responder comentários no Facebook",
      "Ritmo de novos seguidores desacelerou em relação ao mês passado"
    ],
    suggestions: [
      "Aumente a frequência de Reels para 5x/semana e use hashtags de nicho",
      "Defina SLA de 2h para respostas e use bot de triagem no Messenger",
      "Lance campanha de indicação: seguidores que trouxerem amigos ganham brinde"
    ],
  },
  {
    id: "anuncios",
    name: "Anúncios",
    icon: Megaphone,
    value: "312",
    unit: "anúncios ativos",
    trend: 16,
    health: 82,
    status: "atencao",
    insight: "Boa cobertura nos portais, com destaque para imóveis premium.",
    spark: [248, 262, 271, 284, 295, 304, 312],
    metrics: [
      { label: "Portais ativos", value: "5" },
      { label: "Visualizações (30d)", value: "92 mil", trend: 16 },
      { label: "Custo por lead", value: "R$ 38", trend: -6 },
    ],
    warnings: [
      "Anúncios duplicados detectados no portal Zap Imóveis",
      "CPL (Custo por Lead) na campanha Higienópolis subiu 18%"
    ],
    suggestions: [
      "Revise e remova duplicatas no Zap hoje; implemente checklist de publicação",
      "Pause os anúncios de maior CPL e redistribua verba para criativos de melhor desempenho"
    ],
  },
  {
    id: "pessoas",
    name: "Pessoas e Equipe",
    icon: Users,
    value: "23",
    unit: "corretores ativos",
    trend: 5,
    health: 85,
    status: "atencao",
    insight: "Equipe engajada com produtividade equilibrada entre os corretores.",
    spark: [19, 20, 20, 21, 22, 22, 23],
    metrics: [
      { label: "Produtividade média", value: "4,2 deals", trend: 5 },
      { label: "Onboarding ativo", value: "2" },
      { label: "Satisfação interna", value: "8,9", trend: 4 },
    ],
    warnings: [
      "2 corretores recém-contratados sem mentor alocado",
      "Taxa de turnover anual está em 15% (limite recomendado: 12%)"
    ],
    suggestions: [
      "Designe um mentor sênior para cada novo corretor até o final da semana",
      "Implemente pesquisa mensal de clima e 1:1 quinzenal para reduzir insatisfação"
    ],
  },
  {
    id: "jornada",
    name: "Jornada do Cliente",
    icon: RouteIcon,
    value: "287",
    unit: "leads em atendimento",
    trend: 18,
    health: 74,
    status: "atencao",
    insight: "Volume crescente de leads, atenção ao tempo de primeira resposta.",
    spark: [210, 228, 244, 256, 268, 279, 287],
    metrics: [
      { label: "Tempo 1ª resposta", value: "6h", trend: -3 },
      { label: "Taxa de conversão", value: "32,8%", trend: 14 },
      { label: "Em negociação", value: "61", trend: 9 },
    ],
    warnings: [
      "8 leads sem primeiro atendimento nas últimas 6h",
      "Conversão de 'Visita Realizada' para 'Proposta' caiu 4.2%",
      "Tempo médio de primeira resposta fora do horário comercial está em 11h"
    ],
    suggestions: [
      "Acione gestor de plantão agora para redistribuir esses 8 leads entre a equipe",
      "Realize treinamento de objeções e revise o script de abordagem pós-visita",
      "Configure auto-resposta no WhatsApp fora do horário com previsão de retorno"
    ],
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
    spark: [3.6, 3.9, 4.1, 4.3, 4.5, 4.6, 4.8],
    metrics: [
      { label: "Ticket médio", value: "R$ 1,48M", trend: 9 },
      { label: "Comissões previstas", value: "R$ 288k", trend: 23 },
      { label: "Inadimplência", value: "1,2%", trend: -2 },
    ],
    warnings: [
      "2 faturas de comissão em atraso há mais de 15 dias"
    ],
    suggestions: [
      "Entre em contato direto com os clientes inadimplentes e ofereça parcelamento com desconto de juros"
    ],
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
    spark: [3, 4, 6, 7, 9, 10, 12],
    metrics: [
      { label: "Preço médio m²", value: "R$ 9.240", trend: 12 },
      { label: "Liquidez média", value: "47 dias", trend: -5 },
      { label: "Demanda relativa", value: "Alta", trend: 6 },
    ],
    warnings: [
      "Tempo de liquidez média (47 dias) aumentou em relação ao mês anterior (42 dias)",
      "Carência de dados atualizados de lançamentos concorrentes na Zona Oeste"
    ],
    suggestions: [
      "Revise precificação dos imóveis com liquidez acima de 50 dias e ofereça desconto estratégico",
      "Acione inteligência de mercado para mapear lançamentos concorrentes na Zona Oeste esta semana"
    ],
  },
  {
    id: "qualidade",
    name: "Qualidade",
    icon: Star,
    value: "8,7",
    unit: "NPS médio",
    trend: 5,
    health: 81,
    status: "atencao",
    insight: "Clientes satisfeitos com o atendimento, avaliações positivas crescendo.",
    spark: [8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7],
    metrics: [
      { label: "Avaliações (30d)", value: "164", trend: 5 },
      { label: "Promotores", value: "78%", trend: 4 },
      { label: "Reclamações", value: "6", trend: -12 },
    ],
    warnings: [
      "3 avaliações negativas no pós-venda sem plano de ação registrado",
      "Índice de detratores subiu de 4% para 6%"
    ],
    suggestions: [
      "Abra chamado de SAC para cada avaliação negativa e envie pesquisa de satisfação em 24h",
      "Crie programa de reconquista: entre em contato com detratores e ofereça benefício exclusivo"
    ],
  },
  {
    id: "contratos",
    name: "Contratos e Propostas",
    icon: FileSignature,
    value: "19",
    unit: "propostas em andamento",
    trend: 11,
    health: 88,
    status: "atencao",
    insight: "Pipeline saudável, com boa taxa de fechamento nas propostas recentes.",
    spark: [12, 13, 15, 16, 17, 18, 19],
    metrics: [
      { label: "Em assinatura", value: "7" },
      { label: "Fechados no mês", value: "11", trend: 11 },
      { label: "Taxa de fechamento", value: "58%", trend: 6 },
    ],
    warnings: [
      "Tempo médio para análise jurídica de propostas subiu para 48h (meta: 24h)",
      "1 proposta de alto valor expirando nas próximas 24h sem retorno do cliente"
    ],
    suggestions: [
      "Priorize as propostas mais antigas na fila jurídica e contrate suporte temporário se necessário",
      "Ligue agora para o cliente da proposta em vencimento e ofereça extensão do prazo com bônus"
    ],
  },
];

export const statusLabel: Record<HealthStatus, string> = {
  saudavel: "Saudável",
  atencao: "Atenção",
  critico: "Alerta",
};

export const overview = {
  health: 83,
  healthy: 1,
  attention: 8,
  critical: 0,
};

// Generates filtered versions of the data to simulate database queries when filters are selected
export function getFilteredIslands(dateRange: string, unit: string, team: string): Island[] {
  // Simple seed-based random adjustment to values to simulate dynamic filters
  const seed = (dateRange.length + unit.length + team.length) % 10;
  
  if (seed === 0) return islands;

  return islands.map((island) => {
    // Generate slight variations based on the seed
    const valFloat = parseFloat(island.value.replace(/[^0-9,-]/g, "").replace(",", "."));
    let newValue = island.value;
    
    if (!isNaN(valFloat)) {
      const variation = 1 + ((seed - 5) * 0.03); // +/- 15% variation
      const formatted = (valFloat * variation).toFixed(island.id === "qualidade" ? 1 : 0);
      if (island.id === "financeiro") {
        newValue = `R$ ${(valFloat * variation).toFixed(1)}M`;
      } else if (island.id === "mercado") {
        newValue = `+${Math.max(1, Math.round(valFloat * variation))}%`;
      } else {
        // Add thousands separator
        newValue = Number(formatted).toLocaleString("pt-BR");
      }
    }

    const newHealth = Math.min(100, Math.max(30, island.health + (seed - 5)));
    const newStatus: HealthStatus = getHealthStatus(newHealth);

    // Adjust trend slightly
    const newTrend = island.trend + (seed - 5);

    return {
      ...island,
      value: newValue,
      health: newHealth,
      status: newStatus,
      trend: newTrend,
      spark: island.spark.map((v) => Math.round(v * (1 + (seed - 5) * 0.015))),
    };
  });
}
