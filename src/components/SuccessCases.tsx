import React, { useState, useEffect, useCallback } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Compass,
  Copy,
  Flame,
  Heart,
  Image as ImageIcon,
  Instagram,
  Layers,
  Maximize2,
  MessageCircle,
  Play,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface MetricTile {
  label: string;
  value: string;
  sublabel: string;
}

interface GrowthMeasure {
  label: string;
  value: string;
  highlight?: string;
}

interface TopEngagementPost {
  rank: number;
  shortcode: string;
  date: string;
  format: "Vídeo" | "Foto" | "Carrossel";
  pinned?: boolean;
  likes: string;
  comments: string;
  engagement: string;
  medianMultiplier: string;
  subject: string;
  observation?: string;
  url: string;
  imageUrl: string;
  fallbackImageUrl: string;
}

export interface SuccessCase {
  index: string;
  username: string;
  handle: string;
  name: string;
  category:
    | "INFOPRODUTOS"
    | "EDIÇÃO DE VÍDEO E IMAGEM"
    | "COORD. MARKETING"
    | "SOCIAL MEDIA";
  filterGroup: "coord" | "infoprodutos" | "midia";
  url: string;
  avatarUrl: string;
  fallbackAvatarUrl: string;
  followersDisplay: string;
  followersExact: string;
  postsDisplay: string;
  baseFollowersDisplay: string;
  gainedFollowersDisplay: string;
  growthPercent: number;
  presentation: string;
  deliverables: string;
  detailHeadline: string;
  detailSourceNote: string;
  expandedMetrics: MetricTile[];
  howItGrew: string[];
  growthMeasures: GrowthMeasure[];
  appliedStrategies: string[];
  topEngagementPosts: TopEngagementPost[];
}

// Ordered strictly per user specification:
// 01 Paulinho dos Leilões · 02 Vozão Cast · 03 Novo Jovem CE · 04 Marcão da EMA · 05 Franklin Motos · 06 Fut Cearense
const SUCCESS_CASES: SuccessCase[] = [
  {
    index: "01",
    username: "paulinhodosleiloes",
    handle: "@paulinhodosleiloes",
    name: "Paulinho dos Leilões",
    category: "INFOPRODUTOS",
    filterGroup: "infoprodutos",
    url: "https://www.instagram.com/paulinhodosleiloes/",
    avatarUrl: "/api/instagram-avatar/paulinhodosleiloes",
    fallbackAvatarUrl: "/avatars/paulinhodosleiloes.jpg",
    followersDisplay: "959.000",
    followersExact: "959 mil",
    postsDisplay: "1.326 posts",
    baseFollowersDisplay: "715K",
    gainedFollowersDisplay: "+243K",
    growthPercent: 34,
    presentation:
      "Estruturação estratégica de infoprodutos, posicionamento de autoridade e funil de conversão digital para escalar vendas no nicho de leilões.",
    deliverables: "Funil de Lançamento · Oferta & Copy · Tráfego & Retenção",
    detailHeadline:
      "Melhor período histórico da conta no Meta Business Suite: mais de 4x o volume de novos seguidores do mês anterior com alta taxa de conversão de visitas.",
    detailSourceNote: "Meta Business Suite · período de 28 dias (04/11–01/12/2026 vs. ciclo anterior)",
    expandedMetrics: [
      { label: "Novos seguidores (28d)", value: "125,9 mil", sublabel: "antes 30,0 mil · +319%" },
      { label: "Visualizações (28d)", value: "17,5 mi", sublabel: "antes 8,5 mi · +106%" },
      { label: "Visitas ao perfil (28d)", value: "244,7 mil", sublabel: "antes 101,4 mil · +141%" },
      { label: "Interações (28d)", value: "818,4 mil", sublabel: "antes 359,6 mil · +128%" },
      { label: "Alcance acumulado", value: "9,3 mi", sublabel: "antes 4,4 mi · +112%" },
      { label: "Cliques no link", value: "9.439", sublabel: "antes 5.734 · +65%" },
    ],
    howItGrew: [
      "Um conteúdo viral em 16–17/11 abriu a curva de aceleração com recorde de 33.670 novos seguidores em um único dia, sustentando média de 4.548 seguidores/dia nas duas semanas seguintes (~9x a média de outubro).",
      "A conversão de visitas em seguidores saltou de 29,6% para 51,4%: mais da metade de quem visitou o perfil passou a seguir, validando bio, destaques e posts fixados.",
      "Mesmo com a entrada massiva de público novo, o engajamento não diluiu — subiu de 4,2% para 4,7% sobre visualizações e de 8,2% para 8,8% sobre alcance.",
    ],
    growthMeasures: [
      { label: "Novos seguidores (28 dias)", value: "30.027 → 125.852", highlight: "+319%" },
      { label: "Visitas que viraram seguidores", value: "29,6% → 51,4%", highlight: "+21,8 p.p." },
      { label: "Média diária de seguidores", value: "1.072 → 4.495/dia", highlight: "4,2x" },
      { label: "Recorde em um único dia", value: "33.670 seguidores", highlight: "17/11" },
      { label: "Ritmo sustentado pós-pico", value: "4.548 seguidores/dia", highlight: "18/11–01/12" },
      { label: "Interações ÷ visualizações", value: "4,2% → 4,7%", highlight: "Qualidade ↑" },
    ],
    appliedStrategies: [
      "Posicionamento de autoridade direto na bio com promessa de transformação e prova concreta (+1.500 arremates).",
      "Estrutura de perfil otimizada para conversão (bio, destaques estratégicos e fixados alinhados ao funil de infoprodutos).",
      "Exploração de ganchos virais combinada com cadência de reels e stories para reter os 126 mil novos seguidores.",
      "Expansão de cliques no link (+65%) direcionando tráfego orgânico aquecido para a oferta principal.",
    ],
    topEngagementPosts: [
      {
        rank: 1,
        shortcode: "DghauxWO6fR",
        date: "04/12/2026",
        format: "Foto",
        likes: "9.818",
        comments: "97",
        engagement: "9.915",
        medianMultiplier: "38,9x",
        subject: "Frase de fé e gratidão",
        url: "https://www.instagram.com/p/DghauxWO6fR/",
        imageUrl: "/top-posts/DghauxWO6fR.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DghauxWO6fR",
      },
      {
        rank: 2,
        shortcode: "Dge-W4MOcYo",
        date: "03/12/2026",
        format: "Foto",
        likes: "9.398",
        comments: "20",
        engagement: "9.418",
        medianMultiplier: "36,9x",
        subject: "Frase de fé",
        url: "https://www.instagram.com/p/Dge-W4MOcYo/",
        imageUrl: "/top-posts/Dge-W4MOcYo.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/Dge-W4MOcYo",
      },
      {
        rank: 3,
        shortcode: "DgZqENpu4ju",
        date: "01/12/2026",
        format: "Foto",
        likes: "7.636",
        comments: "28",
        engagement: "7.664",
        medianMultiplier: "30,1x",
        subject: "Frase de fé e propósito",
        url: "https://www.instagram.com/p/DgZqENpu4ju/",
        imageUrl: "/top-posts/DgZqENpu4ju.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DgZqENpu4ju",
      },
      {
        rank: 4,
        shortcode: "DgC82Mjvjwi",
        date: "22/11/2026",
        format: "Foto",
        likes: "6.796",
        comments: "102",
        engagement: "6.898",
        medianMultiplier: "27,1x",
        subject: "Conquista da casa própria (fé e realização)",
        url: "https://www.instagram.com/p/DgC82Mjvjwi/",
        imageUrl: "/top-posts/DgC82Mjvjwi.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DgC82Mjvjwi",
      },
      {
        rank: 5,
        shortcode: "DgcwTW9ltZr",
        date: "02/12/2026",
        format: "Foto",
        likes: "5.936",
        comments: "176",
        engagement: "6.112",
        medianMultiplier: "24,0x",
        subject: "Antes e depois de reforma de imóvel feita com IA",
        url: "https://www.instagram.com/p/DgcwTW9ltZr/",
        imageUrl: "/top-posts/DgcwTW9ltZr.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DgcwTW9ltZr",
      },
    ],
  },
  {
    index: "02",
    username: "vozaocast_",
    handle: "@vozaocast_",
    name: "Vozão Cast",
    category: "COORD. MARKETING",
    filterGroup: "coord",
    url: "https://www.instagram.com/vozaocast_/",
    avatarUrl: "/api/instagram-avatar/vozaocast_",
    fallbackAvatarUrl: "/avatars/vozaocast_.jpg",
    followersDisplay: "31.600",
    followersExact: "31,6 mil",
    postsDisplay: "541 posts",
    baseFollowersDisplay: "22.9K",
    gainedFollowersDisplay: "+8.7K",
    growthPercent: 38,
    presentation:
      "Coordenação de marketing para ecossistema de podcast, estratégia de distribuição multiplataforma e ampliação de audiência recorrente.",
    deliverables: "Distribuição · Posicionamento · Crescimento de Canal",
    detailHeadline:
      "Perfil com a melhor distribuição de reels do portfólio: cada vídeo típico alcança 130% da base inteira de seguidores com engajamento de 8,24%.",
    detailSourceNote: "Instagram + HypeAuditor · análise dos 12 reels mais recentes",
    expandedMetrics: [
      { label: "Alcance dos Reels", value: "130%", sublabel: "1,3x a base (líder do portfólio)" },
      { label: "Mediana dos Reels", value: "41,2 mil", sublabel: "visualizações por vídeo típico" },
      { label: "Maior Reel recente", value: "219 mil", sublabel: "7x a base de seguidores" },
      { label: "Engajamento médio", value: "8,24%", sublabel: "~2,1 mil curtidas por post" },
    ],
    howItGrew: [
      "O conteúdo típico supera o tamanho total da própria conta (130% da base), garantindo entrada constante de audiência que ainda não segue o perfil.",
      "Dois cortes recentes romperam a barreira das 100 mil visualizações (219 mil e 115 mil), ampliando o reconhecimento do podcast dentro e fora da bolha local.",
      "A taxa de engajamento de 8,24% (média de 2,1 mil curtidas/post) sinaliza forte identificação emocional e participação ativa da comunidade.",
    ],
    growthMeasures: [
      { label: "Alcance típico (mediana ÷ base)", value: "130% da base", highlight: "1º lugar" },
      { label: "Mediana dos 12 últimos reels", value: "41,2 mil views", highlight: "Alta entrega" },
      { label: "Maiores picos recentes", value: "219 mil e 115 mil", highlight: "Até 7x a base" },
      { label: "Taxa de engajamento", value: "8,24%", highlight: "2,1 mil curtidas/post" },
    ],
    appliedStrategies: [
      "Coordenação de marketing dedicada ao ecossistema completo do podcast e recorte editorial de episódios.",
      "Distribuição multiplataforma integrada com YouTube e Telegram organizados nos destaques e hub de links na bio.",
      "Posicionamento de nicho claro e proprietário: primeiro podcast do Ceará SC, de torcedor para torcedor.",
      "Reforço de chamada para seguir diretamente na tela e na legenda dos cortes de maior alcance.",
    ],
    topEngagementPosts: [
      {
        rank: 1,
        shortcode: "DPe80sACWXK",
        date: "06/10/2025",
        format: "Vídeo",
        likes: "21.500",
        comments: "473",
        engagement: "21.973",
        medianMultiplier: "16,3x",
        subject: "Análise da visão de jogo do Vina",
        observation: "5.952 compartilhamentos",
        url: "https://www.instagram.com/p/DPe80sACWXK/",
        imageUrl: "/top-posts/DPe80sACWXK.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DPe80sACWXK",
      },
      {
        rank: 2,
        shortcode: "DP4xijVCbQ5",
        date: "16/10/2025",
        format: "Vídeo",
        likes: "7.269",
        comments: "117",
        engagement: "7.386",
        medianMultiplier: "5,5x",
        subject: "Análise do Vina em gol contra o Sport",
        observation: "1.526 compartilhamentos",
        url: "https://www.instagram.com/p/DP4xijVCbQ5/",
        imageUrl: "/top-posts/DP4xijVCbQ5.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DP4xijVCbQ5",
      },
      {
        rank: 3,
        shortcode: "DNB5HUiOTCd",
        date: "06/08/2025",
        format: "Foto",
        likes: "4.864",
        comments: "63",
        engagement: "4.927",
        medianMultiplier: "3,7x",
        subject: '"Fechado": contratação do volante Zanocelo',
        url: "https://www.instagram.com/p/DNB5HUiOTCd/",
        imageUrl: "/top-posts/DNB5HUiOTCd.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DNB5HUiOTCd",
      },
      {
        rank: 4,
        shortcode: "DMvBb3bO05Z",
        date: "30/07/2025",
        format: "Carrossel",
        likes: "4.325",
        comments: "28",
        engagement: "4.353",
        medianMultiplier: "3,2x",
        subject: "Jogos marcantes do Vina, com pergunta ao público",
        url: "https://www.instagram.com/p/DMvBb3bO05Z/",
        imageUrl: "/top-posts/DMvBb3bO05Z.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DMvBb3bO05Z",
      },
      {
        rank: 5,
        shortcode: "DNjoBiyO3O0",
        date: "20/08/2025",
        format: "Foto",
        likes: "3.949",
        comments: "44",
        engagement: "3.993",
        medianMultiplier: "3,0x",
        subject: "Proposta pelo atacante Janner Corozo",
        url: "https://www.instagram.com/p/DNjoBiyO3O0/",
        imageUrl: "/top-posts/DNjoBiyO3O0.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DNjoBiyO3O0",
      },
    ],
  },
  {
    index: "03",
    username: "novojovem.ce",
    handle: "@novojovem.ce",
    name: "Novo Jovem CE",
    category: "COORD. MARKETING",
    filterGroup: "coord",
    url: "https://www.instagram.com/novojovem.ce/",
    avatarUrl: "/api/instagram-avatar/novojovem.ce",
    fallbackAvatarUrl: "/avatars/novojovem.ce.jpg",
    followersDisplay: "3.116",
    followersExact: "3.116",
    postsDisplay: "279 posts",
    baseFollowersDisplay: "2.4K",
    gainedFollowersDisplay: "+737",
    growthPercent: 31,
    presentation:
      "Coordenação completa de marketing, alinhamento de narrativa institucional e planejamento de campanhas para engajamento regional.",
    deliverables: "Direção Estratégica · Planejamento · Gestão de Campanhas",
    detailHeadline:
      "Perfil institucional regional com 2º maior alcance proporcional do portfólio (65% da base) e picos virais de até 14x o número de seguidores.",
    detailSourceNote: "Instagram · análise dos 12 reels mais recentes",
    expandedMetrics: [
      { label: "Alcance dos Reels", value: "65%", sublabel: "2 a cada 3 seguidores alcançados" },
      { label: "Mediana dos Reels", value: "2.013", sublabel: "visualizações por vídeo típico" },
      { label: "Maior Reel recente", value: "43,8 mil", sublabel: "14x o tamanho da base" },
      { label: "2º maior Reel", value: "21,3 mil", sublabel: "7x o tamanho da base" },
    ],
    howItGrew: [
      "Reels alinhados às pautas certas romperam amplamente a base institucional: dois vídeos recentes superaram 20 mil visualizações (43,8 mil e 21,3 mil), alcançando de 7x a 14x o total de seguidores.",
      "A entrega recorrente manteve mediana de 2.013 visualizações (65% da base), um desempenho expressivo de retenção e descoberta para contas regionais.",
      "Perfil seletivo (130 contas seguidas) que preserva autoridade institucional e concentra atenção nas ações estaduais.",
    ],
    growthMeasures: [
      { label: "Alcance típico dos Reels", value: "65% da base", highlight: "2º do portfólio" },
      { label: "Maior pico de alcance", value: "43,8 mil views", highlight: "14x a base" },
      { label: "Segundo maior pico", value: "21,3 mil views", highlight: "7x a base" },
      { label: "Mediana dos 12 reels", value: "2.013 views", highlight: "Base 3.116" },
    ],
    appliedStrategies: [
      "Coordenação completa de marketing com alinhamento consistente de narrativa institucional.",
      "Organização estratégica de destaques por agenda e eventos (encontros, atos e ações no estado).",
      "Bio configurada com chamada direta de conversão para filiação pelo link.",
      "Expansão de alcance por meio de replicação dos temas virais e collabs com lideranças regionais.",
    ],
    topEngagementPosts: [
      {
        rank: 1,
        shortcode: "DXMyPIJNtT8",
        date: "16/04/2026",
        format: "Vídeo",
        likes: "420",
        comments: "44",
        engagement: "464",
        medianMultiplier: "8,6x",
        subject: "Vídeo de anúncio",
        observation: "Collab com @generaltheophilo",
        url: "https://www.instagram.com/p/DXMyPIJNtT8/",
        imageUrl: "/top-posts/DXMyPIJNtT8.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DXMyPIJNtT8",
      },
      {
        rank: 2,
        shortcode: "Df7i6n3N9R4",
        date: "19/11/2026",
        format: "Foto",
        likes: "284",
        comments: "43",
        engagement: "327",
        medianMultiplier: "6,1x",
        subject: "Boas-vindas a um novo filiado",
        observation: "Collab com @novo30ce",
        url: "https://www.instagram.com/p/Df7i6n3N9R4/",
        imageUrl: "/top-posts/Df7i6n3N9R4.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/Df7i6n3N9R4",
      },
      {
        rank: 3,
        shortcode: "DccAZCfBSKW",
        date: "24/08/2026",
        format: "Vídeo",
        likes: "267",
        comments: "13",
        engagement: "280",
        medianMultiplier: "5,2x",
        subject: "Visita à Beira-Mar ouvindo comerciantes",
        observation: "Collab com @zel_oficial",
        url: "https://www.instagram.com/p/DccAZCfBSKW/",
        imageUrl: "/top-posts/DccAZCfBSKW.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DccAZCfBSKW",
      },
      {
        rank: 4,
        shortcode: "DctyLXMPZYy",
        date: "31/08/2026",
        format: "Vídeo",
        likes: "226",
        comments: "32",
        engagement: "258",
        medianMultiplier: "4,8x",
        subject: "Visita ao comércio do Buraco da Gia",
        observation: "Collab com @zel_oficial",
        url: "https://www.instagram.com/p/DctyLXMPZYy/",
        imageUrl: "/top-posts/DctyLXMPZYy.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DctyLXMPZYy",
      },
      {
        rank: 5,
        shortcode: "DXsMPKPDMIh",
        date: "28/04/2026",
        format: "Vídeo",
        likes: "159",
        comments: "37",
        engagement: "196",
        medianMultiplier: "3,6x",
        subject: "Chamada para jovens tirarem o título de eleitor",
        observation: "Collab com @novojovem.pe_",
        url: "https://www.instagram.com/p/DXsMPKPDMIh/",
        imageUrl: "/top-posts/DXsMPKPDMIh.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DXsMPKPDMIh",
      },
    ],
  },
  {
    index: "04",
    username: "marcaodaema",
    handle: "@marcaodaema",
    name: "Marcão da EMA",
    category: "SOCIAL MEDIA",
    filterGroup: "midia",
    url: "https://www.instagram.com/marcaodaema/",
    avatarUrl: "/api/instagram-avatar/marcaodaema",
    fallbackAvatarUrl: "/avatars/marcaodaema.jpg",
    followersDisplay: "11.100",
    followersExact: "11,1 mil",
    postsDisplay: "224 posts",
    baseFollowersDisplay: "8.7K",
    gainedFollowersDisplay: "+2.5K",
    growthPercent: 29,
    presentation:
      "Gestão editorial contínua de redes sociais, construção de linha criativa autêntica e otimização de frequência para crescimento orgânico.",
    deliverables: "Calendário Editorial · Conteúdo Diário · Comunidade",
    detailHeadline:
      "Perfil de opinião direta com o maior pico individual do portfólio: os dois principais reels somam 478 mil visualizações (+40x a base).",
    detailSourceNote: "Instagram · análise dos 12 reels mais recentes",
    expandedMetrics: [
      { label: "Maior Reel", value: "325 mil", sublabel: "maior pico do portfólio" },
      { label: "2º maior Reel", value: "153 mil", sublabel: "alta viralização orgânica" },
      { label: "Top 2 Reels somados", value: "478 mil", sublabel: "+40x a base de seguidores" },
      { label: "Mediana dos Reels", value: "2.332", sublabel: "21% da base" },
    ],
    howItGrew: [
      "Dois reels de opinião direta posicionados no topo da aba acumularam 478 mil visualizações (325 mil + 153 mil), superando 40 vezes o tamanho da base e funcionando como vitrine permanente de aquisição.",
      "A identidade editorial autêntica estimula debates e comentários espontâneos, impulsionando entrega orgânica para novos públicos.",
      "A partir da análise de gancho, tema e duração dos dois virais, o calendário direciona novas variações para elevar o patamar recorrente dos demais vídeos.",
    ],
    growthMeasures: [
      { label: "Soma dos 2 maiores reels", value: "478 mil views", highlight: "+40x a base" },
      { label: "Pico máximo individual", value: "325 mil views", highlight: "Recorde geral" },
      { label: "Mediana geral dos 12 reels", value: "2.332 views", highlight: "21% da base" },
      { label: "Volume de publicações", value: "224 posts", highlight: "Conteúdo diário" },
    ],
    appliedStrategies: [
      "Gestão editorial contínua com calendário organizado e frequência diária de conteúdo.",
      "Linha criativa autêntica com tom de opinião direta definido desde a bio.",
      "Construção ativa de comunidade e conversas reais na seção de comentários.",
      "Modelagem de variações a partir dos ganchos e formatos validados nos dois reels virais.",
    ],
    topEngagementPosts: [
      {
        rank: 1,
        shortcode: "DaqwQ9qJrw9",
        date: "11/07/2026",
        format: "Vídeo",
        pinned: true,
        likes: "8.088",
        comments: "648",
        engagement: "8.736",
        medianMultiplier: "301,2x",
        subject: "Vídeo sobre obter a cidadania paraguaia",
        observation: "153 mil views · 1.054 compart.",
        url: "https://www.instagram.com/p/DaqwQ9qJrw9/",
        imageUrl: "/top-posts/DaqwQ9qJrw9.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DaqwQ9qJrw9",
      },
      {
        rank: 2,
        shortcode: "DaJU6nqArBg",
        date: "28/06/2026",
        format: "Vídeo",
        pinned: true,
        likes: "4.843",
        comments: "205",
        engagement: "5.048",
        medianMultiplier: "174,1x",
        subject: "Homenagem em memória de familiares",
        observation: "325 mil views · 259 compart.",
        url: "https://www.instagram.com/p/DaJU6nqArBg/",
        imageUrl: "/top-posts/DaJU6nqArBg.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DaJU6nqArBg",
      },
      {
        rank: 3,
        shortcode: "De7EzArBTbM",
        date: "25/10/2026",
        format: "Vídeo",
        likes: "188",
        comments: "25",
        engagement: "213",
        medianMultiplier: "7,3x",
        subject: "Vídeo de opinião sobre política",
        url: "https://www.instagram.com/p/De7EzArBTbM/",
        imageUrl: "/top-posts/De7EzArBTbM.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/De7EzArBTbM",
      },
      {
        rank: 4,
        shortcode: "DfPhAp0OEK9",
        date: "02/11/2026",
        format: "Vídeo",
        likes: "103",
        comments: "31",
        engagement: "134",
        medianMultiplier: "4,6x",
        subject: "Vídeo de opinião sobre política",
        url: "https://www.instagram.com/p/DfPhAp0OEK9/",
        imageUrl: "/top-posts/DfPhAp0OEK9.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DfPhAp0OEK9",
      },
      {
        rank: 5,
        shortcode: "DfVCvEsuVSr",
        date: "04/11/2026",
        format: "Foto",
        likes: "78",
        comments: "35",
        engagement: "113",
        medianMultiplier: "3,9x",
        subject: "Desabafo sobre a situação do país",
        url: "https://www.instagram.com/p/DfVCvEsuVSr/",
        imageUrl: "/top-posts/DfVCvEsuVSr.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DfVCvEsuVSr",
      },
    ],
  },
  {
    index: "05",
    username: "franklin.motos",
    handle: "@franklin.motos",
    name: "Franklin Motos",
    category: "COORD. MARKETING",
    filterGroup: "coord",
    url: "https://www.instagram.com/franklin.motos/",
    avatarUrl: "/api/instagram-avatar/franklin.motos",
    fallbackAvatarUrl: "/avatars/franklin.motos.jpg",
    followersDisplay: "2.390",
    followersExact: "2.390",
    postsDisplay: "319 posts",
    baseFollowersDisplay: "1.9K",
    gainedFollowersDisplay: "+493",
    growthPercent: 26,
    presentation:
      "Coordenação de marketing comercial focada em geração de demanda qualificada, fortalecimento de marca local e conversão de vendas.",
    deliverables: "Marketing Comercial · Captação de Leads · Branding Local",
    detailHeadline:
      "Negócio local estruturado como vitrine e catálogo de vendas: avanço de +8,61% no ciclo público recente com retenção integral dos novos seguidores.",
    detailSourceNote: "Instagram + HypeAuditor · operação comercial local",
    expandedMetrics: [
      { label: "Avanço em ciclo recente", value: "+189", sublabel: "+8,61% em registro de nov/2026" },
      { label: "Engajamento médio", value: "1,49%", sublabel: "audiência comercial local" },
      { label: "Canal de conversão", value: "WhatsApp", sublabel: "catálogo direto na bio" },
      { label: "Posicionamento", value: "20 anos", sublabel: "especialidade em scooters" },
    ],
    howItGrew: [
      "O perfil registrou ganho de +189 seguidores (+8,61%) na janela recente e manteve 100% do avanço na base atual (2.390 seguidores), confirmando atração de público local realmente interessado.",
      "Em vez de depender apenas de alcance genérico, a conta foi desenhada para converter visitas em conversas comerciais direto no catálogo de WhatsApp.",
      "Os destaques por modelo de moto e feedbacks de clientes reduzem objeções e aceleram o contato de quem chega ao perfil.",
    ],
    growthMeasures: [
      { label: "Ganho em janela recente", value: "+189 seguidores", highlight: "+8,61%" },
      { label: "Sustentação pós-ganho", value: "2.384 → 2.390", highlight: "Retenção 100%" },
      { label: "Engajamento médio", value: "1,49%", highlight: "Público local" },
      { label: "Acervo de vitrine", value: "319 publicações", highlight: "Catálogo ativo" },
    ],
    appliedStrategies: [
      "Marketing comercial focado em demanda local qualificada e autoridade de marca na região.",
      "Destaques estruturados como catálogo por modelo (Bros, Fazer, PCX, NMAX, XRE300) e provas sociais de clientes.",
      "Bio objetiva evidenciando especialidade em scooters, 20 anos de mercado e link direto para o WhatsApp.",
      "Ações de mídia local e reels curtos de antes/depois por modelo para gerar conversas de venda.",
    ],
    topEngagementPosts: [
      {
        rank: 1,
        shortcode: "DadYu4kx8Ij",
        date: "06/07/2026",
        format: "Vídeo",
        likes: "174",
        comments: "22",
        engagement: "196",
        medianMultiplier: "17,8x",
        subject: '"É scooter? Traz na Franklin", com endereço',
        observation: "48 compartilhamentos",
        url: "https://www.instagram.com/p/DadYu4kx8Ij/",
        imageUrl: "/top-posts/DadYu4kx8Ij.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DadYu4kx8Ij",
      },
      {
        rank: 2,
        shortcode: "DefR7pMgqAd",
        date: "14/10/2026",
        format: "Vídeo",
        likes: "163",
        comments: "28",
        engagement: "191",
        medianMultiplier: "17,4x",
        subject: "Revisão de Honda PCX",
        observation: "41 compartilhamentos",
        url: "https://www.instagram.com/p/DefR7pMgqAd/",
        imageUrl: "/top-posts/DefR7pMgqAd.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DefR7pMgqAd",
      },
      {
        rank: 3,
        shortcode: "De-Qe0nDAZz",
        date: "26/10/2026",
        format: "Vídeo",
        likes: "34",
        comments: "3",
        engagement: "37",
        medianMultiplier: "3,4x",
        subject: "Anúncio de duas PCX 150 2016 à venda",
        observation: "14 compartilhamentos",
        url: "https://www.instagram.com/p/De-Qe0nDAZz/",
        imageUrl: "/top-posts/De-Qe0nDAZz.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/De-Qe0nDAZz",
      },
    ],
  },
  {
    index: "06",
    username: "futcearense",
    handle: "@futcearense",
    name: "Fut Cearense",
    category: "EDIÇÃO DE VÍDEO E IMAGEM",
    filterGroup: "midia",
    url: "https://www.instagram.com/futcearense/",
    avatarUrl: "/api/instagram-avatar/futcearense",
    fallbackAvatarUrl: "/avatars/futcearense.jpg",
    followersDisplay: "167.000",
    followersExact: "167 mil",
    postsDisplay: "34,6 mil posts",
    baseFollowersDisplay: "135K",
    gainedFollowersDisplay: "+32.5K",
    growthPercent: 24,
    presentation:
      "Pós-produção audiovisual dinâmica, edição de cortes de alto impacto e design de peças esportivas otimizadas para retenção e alcance.",
    deliverables: "Reels & Motion · Tratamento Visual · Identidade Esportiva",
    detailHeadline:
      "Portal esportivo independente de altíssimo volume (34,6 mil posts) com mediana de 43,3 mil views por reel e picos acima de 150 mil visualizações.",
    detailSourceNote: "Instagram + HypeAuditor · análise dos 12 reels mais recentes",
    expandedMetrics: [
      { label: "Mediana dos Reels", value: "43,3 mil", sublabel: "26% da base por vídeo típico" },
      { label: "Maior Reel recente", value: "159 mil", sublabel: "visualizações em corte viral" },
      { label: "Engajamento médio", value: "3,58%", sublabel: "~1,3 mil curtidas por post" },
      { label: "Escala multiplataforma", value: "+40 mi/mês", sublabel: "Instagram + TikTok" },
    ],
    howItGrew: [
      "Operação de altíssima cadência editorial (mais de 34,6 mil publicações) aliada à edição dinâmica mantém entrega consistente: 1 em cada 4 seguidores assiste ao reel típico (43,3 mil views).",
      "Cortes de alto impacto furam a bolha com frequência, atingindo picos de 159 mil, 76,5 mil e 56,5 mil visualizações recentes.",
      "Base grande e estável em expansão contínua (+1.487 seguidores no registro público recente), com engajamento sólido de 3,58%.",
    ],
    growthMeasures: [
      { label: "Mediana dos últimos 12 reels", value: "43,3 mil views", highlight: "26% da base" },
      { label: "Maior pico recente", value: "159 mil views", highlight: "3,7x a mediana" },
      { label: "Ganho registrado no ciclo", value: "+1.487 seguidores", highlight: "Base 167 mil" },
      { label: "Engajamento médio", value: "3,58%", highlight: "1,3 mil curtidas/post" },
    ],
    appliedStrategies: [
      "Pós-produção de cortes rápidos e peças esportivas desenhadas para retenção imediata nos primeiros segundos.",
      "Volume diário intenso acompanhando os momentos quentes da cobertura esportiva.",
      "Distribuição multiplataforma conectando Instagram e TikTok (+40 milhões de visualizações/mês).",
      "Transformação de formatos campeões (como o corte de 159 mil views) em séries recorrentes com chamada para seguir.",
    ],
    topEngagementPosts: [
      {
        rank: 1,
        shortcode: "DVmRHtOj-B3",
        date: "07/03/2026",
        format: "Foto",
        pinned: true,
        likes: "5.295",
        comments: "386",
        engagement: "5.681",
        medianMultiplier: "8,5x",
        subject: "Nota de falecimento de integrante do portal",
        observation: "Fixado no perfil",
        url: "https://www.instagram.com/p/DVmRHtOj-B3/",
        imageUrl: "/top-posts/DVmRHtOj-B3.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DVmRHtOj-B3",
      },
      {
        rank: 2,
        shortcode: "DgxeqqoN787",
        date: "10/12/2026",
        format: "Vídeo",
        likes: "3.202",
        comments: "272",
        engagement: "3.474",
        medianMultiplier: "5,2x",
        subject: "Entrevista do atacante Ciel",
        observation: "288 compartilhamentos",
        url: "https://www.instagram.com/p/DgxeqqoN787/",
        imageUrl: "/top-posts/DgxeqqoN787.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DgxeqqoN787",
      },
      {
        rank: 3,
        shortcode: "DgyDvIWS6B4",
        date: "10/12/2026",
        format: "Foto",
        likes: "2.939",
        comments: "464",
        engagement: "3.403",
        medianMultiplier: "5,1x",
        subject: "Notícia: Ceará multado (muito debate nos comentários)",
        url: "https://www.instagram.com/p/DgyDvIWS6B4/",
        imageUrl: "/top-posts/DgyDvIWS6B4.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DgyDvIWS6B4",
      },
      {
        rank: 4,
        shortcode: "DguwlhWtMj2",
        date: "09/12/2026",
        format: "Foto",
        likes: "2.545",
        comments: "23",
        engagement: "2.568",
        medianMultiplier: "3,9x",
        subject: "Renovação de Lucas Sasha no Fortaleza",
        url: "https://www.instagram.com/p/DguwlhWtMj2/",
        imageUrl: "/top-posts/DguwlhWtMj2.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DguwlhWtMj2",
      },
      {
        rank: 5,
        shortcode: "DgyX8FKonNl",
        date: "10/12/2026",
        format: "Vídeo",
        likes: "2.452",
        comments: "41",
        engagement: "2.493",
        medianMultiplier: "3,7x",
        subject: "Gol de atleta cria do futebol cearense na Juventus",
        observation: "326 compartilhamentos",
        url: "https://www.instagram.com/p/DgyX8FKonNl/",
        imageUrl: "/top-posts/DgyX8FKonNl.jpg",
        fallbackImageUrl: "/api/instagram-shortcode-image/DgyX8FKonNl",
      },
    ],
  },
];

type DetailTab = "metricas" | "crescimento" | "estrategias";

export const SuccessCases: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "coord" | "infoprodutos" | "midia">("all");
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [imageStage, setImageStage] = useState<Record<string, "live" | "local" | "failed">>({});
  const [postImageStage, setPostImageStage] = useState<
    Record<string, "local" | "proxy" | "failed">
  >({});
  const [selectedCase, setSelectedCase] = useState<SuccessCase | null>(null);
  const [activeTab, setActiveTab] = useState<DetailTab>("metricas");
  const [onlyVideos, setOnlyVideos] = useState<boolean>(false);
  const [modalTilt, setModalTilt] = useState<{ rx: number; ry: number; gx: number; gy: number }>({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
  });

  const filteredCases =
    filter === "all"
      ? SUCCESS_CASES
      : SUCCESS_CASES.filter((item) => item.filterGroup === filter);

  const openCaseDetails = useCallback((item: SuccessCase, tab: DetailTab = "metricas") => {
    setSelectedCase(item);
    setActiveTab(tab);
    setOnlyVideos(false);
    setModalTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  }, []);

  const closeModal = useCallback(() => {
    setSelectedCase(null);
    setModalTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  }, []);

  // Lock background scroll cleanly (including iOS Safari & mobile touch drag) and support Escape key
  useEffect(() => {
    if (!selectedCase) return;
    const scrollY = window.scrollY;
    const prevBodyStyle = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyStyle.overflow;
      document.body.style.position = prevBodyStyle.position;
      document.body.style.top = prevBodyStyle.top;
      document.body.style.left = prevBodyStyle.left;
      document.body.style.right = prevBodyStyle.right;
      document.body.style.width = prevBodyStyle.width;
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCase, closeModal]);

  const handleCopy = (url: string, index: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleImageError = (index: string) => {
    setImageStage((prev) => {
      const current = prev[index] ?? "live";
      if (current === "live") {
        return { ...prev, [index]: "local" };
      }
      return { ...prev, [index]: "failed" };
    });
  };

  const handlePostImageError = (shortcode: string) => {
    setPostImageStage((prev) => {
      const current = prev[shortcode] ?? "local";
      if (current === "local") {
        return { ...prev, [shortcode]: "proxy" };
      }
      return { ...prev, [shortcode]: "failed" };
    });
  };

  const renderAvatar = (item: SuccessCase, sizeClasses: string, iconSize: string) => {
    const stage = imageStage[item.index] ?? "live";
    return (
      <div
        className={`${sizeClasses} rounded-xl overflow-hidden bg-neutral-900 border border-white/20 group-hover:border-white transition-colors duration-300 flex items-center justify-center shrink-0`}
      >
        {stage !== "failed" ? (
          <img
            src={stage === "live" ? item.avatarUrl : item.fallbackAvatarUrl}
            alt={item.name}
            onError={() => handleImageError(item.index)}
            className="w-full h-full object-cover"
          />
        ) : (
          <Instagram className={`${iconSize} text-white`} />
        )}
      </div>
    );
  };

  const handleModalPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only apply 3D tilt on mouse hover — never interfere with touch scrolling on mobile
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setModalTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleModalPointerLeave = () => {
    setModalTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const selectedVideoCount = selectedCase
    ? selectedCase.topEngagementPosts.filter((p) => p.format === "Vídeo").length
    : 0;
  const hasMixedFormats =
    selectedCase !== null &&
    selectedVideoCount > 0 &&
    selectedVideoCount < selectedCase.topEngagementPosts.length;
  const displayedTopPosts = selectedCase
    ? onlyVideos && selectedVideoCount > 0
      ? selectedCase.topEngagementPosts.filter((p) => p.format === "Vídeo")
      : selectedCase.topEngagementPosts
    : [];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header & Interactive Filter Controls (Dark Palette: Black + Crisp White) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-white/15">
        <div className="space-y-2.5 text-left">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400 font-bold">
            <span className="text-white">02</span>
            <span aria-hidden="true">·</span>
            <span>RESULTADOS & ATUAÇÃO</span>
            <span aria-hidden="true">·</span>
            <span className="text-white">+1.17M SEGUIDORES SOMADOS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            Cases de Sucesso
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl leading-relaxed">
            Perfis e projetos conduzidos com estratégia, coordenação criativa, edição audiovisual e gestão orientada a crescimento. Clique em qualquer card para ver o case em detalhes.
          </p>
        </div>

        {/* Interactive Filter Tabs (Dark Monochrome) */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-neutral-900 rounded-xl border border-white/15 shrink-0">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === "all"
                ? "bg-white text-black shadow-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Todos (6)
          </button>
          <button
            onClick={() => setFilter("coord")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === "coord"
                ? "bg-white text-black shadow-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Coord. Marketing (3)
          </button>
          <button
            onClick={() => setFilter("infoprodutos")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === "infoprodutos"
                ? "bg-white text-black shadow-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Infoprodutos (1)
          </button>
          <button
            onClick={() => setFilter("midia")}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              filter === "midia"
                ? "bg-white text-black shadow-sm"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Social & Edição (2)
          </button>
        </div>
      </div>

      {/* 3-Column Responsive Dark Cases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCases.map((item) => {
          const baseRatio = Math.round((100 / (100 + item.growthPercent)) * 100);
          return (
            <motion.div
              key={item.index}
              layout
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => openCaseDetails(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openCaseDetails(item);
                }
              }}
              aria-label={`Ver case em detalhes de ${item.name}`}
              className="group relative bg-neutral-950 border-2 border-white/20 hover:border-white rounded-2xl p-6 flex flex-col justify-between transition-colors duration-300 hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.95)] cursor-pointer text-left"
            >
              <div>
                {/* Top Metadata + Copy Link & Expand Indicator */}
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-white uppercase tracking-wider truncate">
                    <span>{item.index}</span>
                    <span aria-hidden="true" className="text-neutral-600">
                      ·
                    </span>
                    <span className="truncate text-neutral-300">{item.category}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={(e) => handleCopy(item.url, item.index, e)}
                      className="p-1.5 rounded-lg border border-white/20 hover:border-white bg-neutral-900 hover:bg-white text-neutral-300 hover:text-black transition-all flex items-center gap-1 cursor-pointer"
                      title="Copiar link do Instagram"
                      aria-label={`Copiar link de ${item.name}`}
                    >
                      {copiedIndex === item.index ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <span
                      aria-hidden="true"
                      className="p-1.5 rounded-lg border border-white/15 bg-neutral-900 text-neutral-400 group-hover:text-white group-hover:border-white/40 transition-colors"
                      title="Ver case em detalhes"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Account Identity Block with Client Profile Picture */}
                <div className="mt-5 flex items-center gap-3.5">
                  {renderAvatar(item, "w-12 h-12", "w-5 h-5")}
                  <div className="min-w-0">
                    <h3 className="font-display font-black text-lg text-white leading-tight truncate">
                      {item.name}
                    </h3>
                    <p className="font-mono text-xs text-neutral-400 truncate mt-0.5">
                      {item.handle}
                    </p>
                  </div>
                </div>

                {/* HIGH-IMPACT FOLLOWER & GROWTH METRIC BLOCK */}
                <div className="mt-5 p-4 rounded-xl bg-black border border-white/15 group-hover:border-white/40 transition-colors">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold mb-1">
                        SEGUIDORES
                      </span>
                      <span className="block font-display font-black text-4xl sm:text-[42px] tracking-tighter text-white leading-none tabular-nums">
                        {item.followersDisplay}
                      </span>
                    </div>

                    <div className="flex flex-col items-end shrink-0">
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white text-black font-mono text-sm font-black tracking-tight">
                        <TrendingUp className="w-3.5 h-3.5 stroke-[2.6]" />
                        <span>+{item.growthPercent}%</span>
                      </div>
                      <span className="font-mono text-[10px] text-neutral-400 mt-1.5">
                        {item.gainedFollowersDisplay} novos
                      </span>
                    </div>
                  </div>

                  {/* Minimal Monochrome Growth Bar (Base vs. Growth Gain) */}
                  <div className="mt-3.5">
                    <div className="w-full h-1.5 rounded-full bg-neutral-800 overflow-hidden flex">
                      <div
                        className="h-full bg-neutral-500"
                        style={{ width: `${baseRatio}%` }}
                      />
                      <div
                        className="h-full bg-white"
                        style={{ width: `${100 - baseRatio}%` }}
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-neutral-500">
                      <span>Base {item.baseFollowersDisplay}</span>
                      <span className="text-neutral-300 font-bold">
                        Atual {item.followersDisplay}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Presentation Description */}
                <p className="mt-4 text-sm text-neutral-300 leading-relaxed line-clamp-3">
                  {item.presentation}
                </p>

                {/* Quiet Unboxed Deliverables Line */}
                <p className="mt-4 text-[11px] font-mono text-neutral-500 border-t border-white/10 pt-3">
                  {item.deliverables}
                </p>
              </div>

              {/* Action Row */}
              <div className="mt-5 pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openCaseDetails(item);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-black transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>Ver Case em Detalhes</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Abrir Instagram de ${item.name}`}
                  title="Abrir perfil no Instagram"
                  className="inline-flex items-center justify-center p-2.5 rounded-xl border border-white/25 hover:border-white bg-neutral-900 hover:bg-white text-white hover:text-black transition-all shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ============================================================
          INTERACTIVE 3D DETAIL MODAL + BLURRED BACKGROUND
         ============================================================ */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            key="case-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overscroll-none touch-none"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-detail-modal-title"
          >
            {/* 3D Perspective Stage */}
            <div
              className="w-full max-w-3xl max-h-[90dvh] flex flex-col touch-auto"
              style={{ perspective: "1600px" }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                key={selectedCase.index}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                  y: 28,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotateX: modalTilt.rx,
                  rotateY: modalTilt.ry,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.92,
                  y: 20,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 26,
                  mass: 0.85,
                }}
                onPointerMove={handleModalPointerMove}
                onPointerLeave={handleModalPointerLeave}
                className="relative w-full rounded-3xl bg-neutral-950 border-2 border-white text-white shadow-[0_32px_90px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.18)] overflow-hidden max-h-[90dvh] flex flex-col"
              >
                {/* Dynamic Monochrome Specular Glare Tracking Cursor */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    background: `radial-gradient(circle 380px at ${modalTilt.gx}% ${modalTilt.gy}%, rgba(255,255,255,0.22), transparent 70%)`,
                  }}
                />

                {/* Fixed Top Bar: Always reachable on mobile while scrolling */}
                <div className="relative z-10 shrink-0 px-5 sm:px-8 py-4 sm:py-5 border-b border-white/15 bg-neutral-950/95 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-widest text-neutral-300 min-w-0">
                    <span className="text-white shrink-0">{selectedCase.index}</span>
                    <span aria-hidden="true" className="text-neutral-600">
                      ·
                    </span>
                    <span className="truncate">{selectedCase.category}</span>
                    <span aria-hidden="true" className="hidden sm:inline text-neutral-600">
                      ·
                    </span>
                    <span className="hidden sm:inline text-neutral-400 shrink-0">
                      {selectedCase.postsDisplay}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Fechar detalhes do case"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 text-xs font-bold transition-all cursor-pointer shrink-0"
                  >
                    <span>Fechar</span>
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Isolated Touch-Scrollable Modal Body */}
                <div
                  className="relative flex-1 min-h-0 px-5 sm:px-8 py-5 sm:py-7 overflow-y-auto overscroll-contain touch-pan-y"
                  style={{ WebkitOverflowScrolling: "touch" }}
                >
                  {/* Identity Header + Main Follower & Growth Summary */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="flex items-center gap-4 min-w-0">
                      {renderAvatar(selectedCase, "w-16 h-16 sm:w-[72px] sm:h-[72px]", "w-7 h-7")}
                      <div className="min-w-0">
                        <h3
                          id="case-detail-modal-title"
                          className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-tight truncate"
                        >
                          {selectedCase.name}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <a
                            href={selectedCase.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors"
                          >
                            <span>{selectedCase.handle}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <span className="text-neutral-600 font-mono text-xs">·</span>
                          <span className="font-mono text-xs text-white font-bold">
                            {selectedCase.followersExact} seguidores
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Compact Growth Badge */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="px-4 py-2.5 rounded-2xl bg-white text-black flex items-center gap-2.5">
                        <TrendingUp className="w-4 h-4 stroke-[2.6]" />
                        <div className="leading-none">
                          <span className="block font-display font-black text-2xl tracking-tight tabular-nums">
                            +{selectedCase.growthPercent}%
                          </span>
                          <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-600 mt-0.5">
                            {selectedCase.gainedFollowersDisplay} novos
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Executive Summary from PDF */}
                  <p className="mt-4 text-sm text-neutral-300 leading-relaxed">
                    {selectedCase.detailHeadline}
                  </p>

                  {/* Interactive Detail Navigation Tabs */}
                  <div className="mt-6 flex flex-wrap items-center gap-1.5 p-1 bg-black rounded-xl border border-white/15">
                    <button
                      type="button"
                      onClick={() => setActiveTab("metricas")}
                      className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "metricas"
                          ? "bg-white text-black"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      <BarChart3 className="w-3.5 h-3.5" />
                      <span>Métricas & Top Posts</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("crescimento")}
                      className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "crescimento"
                          ? "bg-white text-black"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Como Cresceu & Medidas</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("estrategias")}
                      className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "estrategias"
                          ? "bg-white text-black"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Estratégias Aplicadas</span>
                    </button>
                  </div>

                  {/* TAB 1: MÉTRICAS AMPLIADAS + CONTEÚDOS COM MAIOR ENGAJAMENTO */}
                  {activeTab === "metricas" && (
                    <div className="mt-5 space-y-5">
                      <div
                        className={`grid grid-cols-2 ${
                          selectedCase.expandedMetrics.length >= 6
                            ? "sm:grid-cols-3"
                            : "sm:grid-cols-2"
                        } gap-3`}
                      >
                        {selectedCase.expandedMetrics.map((metric, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-2xl bg-black border border-white/15 flex flex-col justify-between"
                          >
                            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                              {metric.label}
                            </span>
                            <span className="mt-2 font-display font-black text-2xl sm:text-3xl tracking-tight text-white leading-none tabular-nums">
                              {metric.value}
                            </span>
                            <span className="mt-1.5 font-mono text-[10px] text-neutral-400">
                              {metric.sublabel}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* RANKING DE VÍDEOS & POSTS COM MAIOR ENGAJAMENTO */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-black border border-white/15">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-2">
                            <Flame className="w-3.5 h-3.5 text-white" />
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-200 font-bold">
                              {selectedVideoCount === selectedCase.topEngagementPosts.length
                                ? "VÍDEOS COM MAIOR ENGAJAMENTO"
                                : "CONTEÚDOS COM MAIOR ENGAJAMENTO"}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {hasMixedFormats && (
                              <div className="inline-flex items-center p-0.5 rounded-lg bg-neutral-900 border border-white/15">
                                <button
                                  type="button"
                                  onClick={() => setOnlyVideos(false)}
                                  className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                                    !onlyVideos
                                      ? "bg-white text-black"
                                      : "text-neutral-400 hover:text-white"
                                  }`}
                                >
                                  Top {selectedCase.topEngagementPosts.length}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setOnlyVideos(true)}
                                  className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                                    onlyVideos
                                      ? "bg-white text-black"
                                      : "text-neutral-400 hover:text-white"
                                  }`}
                                >
                                  Vídeos ({selectedVideoCount})
                                </button>
                              </div>
                            )}

                            <a
                              href={
                                selectedVideoCount > 0
                                  ? `https://www.instagram.com/${selectedCase.username}/reels/`
                                  : selectedCase.url
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-neutral-400 hover:text-white transition-colors"
                            >
                              <span>{selectedVideoCount > 0 ? "Aba Reels" : selectedCase.handle}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {displayedTopPosts.map((post) => {
                            const isTopOne = post.rank === 1;
                            const isVideo = post.format === "Vídeo";
                            const isCarousel = post.format === "Carrossel";
                            const stage = postImageStage[post.shortcode] ?? "local";

                            return (
                              <a
                                key={`${selectedCase.username}-${post.shortcode}`}
                                href={post.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Abrir conteúdo #${post.rank} (${post.subject}) de ${selectedCase.name} no Instagram`}
                                className={`group/post rounded-xl overflow-hidden bg-neutral-950 border transition-all flex flex-col ${
                                  isTopOne
                                    ? "border-white/45 hover:border-white"
                                    : "border-white/15 hover:border-white"
                                }`}
                              >
                                {/* Real Instagram Post Thumbnail Preview */}
                                <div className="relative aspect-square w-full bg-neutral-900 overflow-hidden">
                                  {stage !== "failed" ? (
                                    <img
                                      src={stage === "local" ? post.imageUrl : post.fallbackImageUrl}
                                      alt={post.subject}
                                      onError={() => handlePostImageError(post.shortcode)}
                                      className="w-full h-full object-cover transition-transform duration-500 group-hover/post:scale-105"
                                    />
                                  ) : (
                                    <div className="w-full h-full relative flex flex-col items-center justify-center gap-2 p-3 text-center bg-gradient-to-br from-neutral-900 via-neutral-950 to-black">
                                      <div className="w-11 h-11 rounded-full bg-white/10 border border-white/25 flex items-center justify-center text-white group-hover/post:scale-110 transition-transform">
                                        {isVideo ? (
                                          <Play className="w-4 h-4 fill-white ml-0.5" />
                                        ) : isCarousel ? (
                                          <Layers className="w-4 h-4" />
                                        ) : (
                                          <ImageIcon className="w-4 h-4" />
                                        )}
                                      </div>
                                      <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-300 font-bold">
                                        {post.observation || `${post.format} · ${selectedCase.handle}`}
                                      </span>
                                    </div>
                                  )}

                                  {/* Top-Left Rank & Pinned Badge */}
                                  <div className="absolute top-2 left-2 flex items-center gap-1">
                                    <span
                                      className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] font-black leading-none ${
                                        isTopOne
                                          ? "bg-white text-black shadow-sm"
                                          : "bg-black/80 text-white border border-white/25"
                                      }`}
                                    >
                                      #{post.rank}
                                    </span>
                                    {post.pinned && (
                                      <span className="px-1.5 py-0.5 rounded-md bg-black/80 border border-white/25 font-mono text-[9px] font-bold uppercase text-white leading-none">
                                        Fixado
                                      </span>
                                    )}
                                  </div>

                                  {/* Top-Right Format Icon + Median Multiplier */}
                                  <div className="absolute top-2 right-2 flex items-center gap-1">
                                    <span className="px-1.5 py-0.5 rounded-md bg-black/80 border border-white/25 font-mono text-[9px] font-black text-white leading-none tabular-nums">
                                      {post.medianMultiplier}
                                    </span>
                                    {(isVideo || isCarousel) && (
                                      <span className="p-1 rounded-md bg-black/80 border border-white/25 text-white">
                                        {isVideo ? (
                                          <Play className="w-2.5 h-2.5 fill-white" />
                                        ) : (
                                          <Layers className="w-2.5 h-2.5" />
                                        )}
                                      </span>
                                    )}
                                  </div>

                                  {/* Bottom Gradient Overlay with Likes, Comments & External Arrow */}
                                  <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center justify-between text-[10px] font-mono text-white">
                                    <div className="flex items-center gap-2">
                                      <span className="inline-flex items-center gap-1 font-bold">
                                        <Heart className="w-3 h-3" />
                                        {post.likes}
                                      </span>
                                      <span className="inline-flex items-center gap-1 text-neutral-300">
                                        <MessageCircle className="w-3 h-3" />
                                        {post.comments}
                                      </span>
                                    </div>
                                    <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover/post:opacity-100 group-hover/post:translate-x-0.5 group-hover/post:-translate-y-0.5 transition-all" />
                                  </div>
                                </div>

                                {/* Caption, Date, Observation & Total Engagement */}
                                <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                                  <div>
                                    <p className="text-[11px] font-bold text-white leading-snug line-clamp-2">
                                      {post.subject}
                                    </p>
                                    <p className="mt-1 font-mono text-[9px] text-neutral-400 leading-snug">
                                      {post.date}
                                      {post.observation ? ` · ${post.observation}` : ""}
                                    </p>
                                  </div>

                                  <div className="pt-1.5 border-t border-white/10 flex items-center justify-between gap-1 font-mono text-[9px]">
                                    <span className="text-white font-black tabular-nums">
                                      {post.engagement} engaj.
                                    </span>
                                    <span className="uppercase tracking-wider text-neutral-400 group-hover/post:text-white transition-colors">
                                      {isVideo
                                        ? "Abrir Vídeo ↗"
                                        : isCarousel
                                        ? "Carrossel ↗"
                                        : "Abrir Post ↗"}
                                    </span>
                                  </div>
                                </div>
                              </a>
                            );
                          })}
                        </div>

                        <p className="mt-3.5 pt-3 border-t border-white/10 font-mono text-[10px] text-neutral-500">
                          {selectedCase.username === "novojovem.ce"
                            ? "Todos os 5 posts são collabs publicadas em parceria com outras contas · engajamento = curtidas + comentários"
                            : "Engajamento = curtidas + comentários · amostra dos 24–48 posts recentes + fixados (11/12/2026)"}
                        </p>
                      </div>

                      <p className="font-mono text-[10px] text-neutral-500">
                        {selectedCase.detailSourceNote}
                      </p>
                    </div>
                  )}

                  {/* TAB 2: COMO CRESCEU & MEDIDAS DE CRESCIMENTO */}
                  {activeTab === "crescimento" && (
                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Explanation of how growth happened */}
                      <div className="p-5 rounded-2xl bg-black border border-white/15">
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 font-bold mb-3.5">
                          COMO O CRESCIMENTO FUNCIONOU
                        </h4>
                        <ul className="space-y-3">
                          {selectedCase.howItGrew.map((reason, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 leading-relaxed"
                            >
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Structured Growth Measurements */}
                      <div className="p-5 rounded-2xl bg-black border border-white/15 flex flex-col justify-between">
                        <div>
                          <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 font-bold mb-3.5">
                            MEDIDAS DE CRESCIMENTO
                          </h4>
                          <div className="divide-y divide-white/10">
                            {selectedCase.growthMeasures.map((measure, idx) => (
                              <div
                                key={idx}
                                className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                              >
                                <div className="min-w-0">
                                  <span className="block text-xs text-neutral-400">
                                    {measure.label}
                                  </span>
                                  <span className="block font-mono text-xs sm:text-sm font-bold text-white mt-0.5">
                                    {measure.value}
                                  </span>
                                </div>
                                {measure.highlight && (
                                  <span className="px-2 py-0.5 rounded-md bg-white text-black font-mono text-[10px] font-black shrink-0">
                                    {measure.highlight}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        <p className="mt-4 pt-3 border-t border-white/10 font-mono text-[10px] text-neutral-500">
                          {selectedCase.detailSourceNote}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: ESTRATÉGIAS APLICADAS & ESCOPO */}
                  {activeTab === "estrategias" && (
                    <div className="mt-5 space-y-4">
                      <div className="p-5 rounded-2xl bg-black border border-white/15">
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 font-bold mb-3.5">
                          ESTRATÉGIAS SELECIONADAS PARA ESTE PERFIL
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedCase.appliedStrategies.map((strategy, idx) => (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-neutral-950 border border-white/10 flex items-start gap-3"
                            >
                              <span className="font-mono text-[11px] font-black text-black bg-white w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                                {strategy}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-black border border-white/15">
                        <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 font-bold mb-2">
                          ESCOPO & ENTREGÁVEIS
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                          {selectedCase.presentation}
                        </p>
                        <p className="mt-3 pt-3 border-t border-white/10 font-mono text-xs text-white font-bold">
                          {selectedCase.deliverables}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Bottom Action Buttons */}
                  <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center gap-3">
                    <a
                      href={selectedCase.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs sm:text-sm font-black transition-all"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Ver Perfil Completo no Instagram</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={(e) => handleCopy(selectedCase.url, selectedCase.index, e)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/25 hover:border-white text-white text-xs sm:text-sm font-bold transition-all cursor-pointer"
                    >
                      {copiedIndex === selectedCase.index ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Link Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copiar Link</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/25 hover:border-white text-white text-xs sm:text-sm font-bold transition-all cursor-pointer"
                    >
                      <span>Voltar</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
