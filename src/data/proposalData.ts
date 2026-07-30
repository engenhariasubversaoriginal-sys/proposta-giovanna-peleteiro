import { BenefitItem, ComparisonFeature, DeliverableItem, FlowStep } from '../types';

export const PROPOSAL_META = {
  clientName: 'Dra. Giovanna Peleteiro',
  officeName: 'Giovanna Peleteiro Advocacia',
  title: 'Proposta de Presença Digital Inteligente',
  subtitle: 'Transformando o atendimento jurídico com tecnologia e inteligência artificial',
  date: 'Julho de 2026',
  code: 'PRO-2026/07-GP',
  whatsappTestNumber: '5514999062928',
  whatsappFormatted: '(14) 999062928',
  approvalWhatsappUrl: 'https://wa.me/5514999062928?text=Ol%C3%A1!%20Aprovo%20a%20proposta%20comercial%20de%20Presen%C3%A7a%20Digital%20Inteligente%20da%20Dra.%20Giovanna%20Peleteiro.',
  urls: {
    antes: 'https://linktr.ee/peleteiroadv',
    depois: 'https://giovanna-peleteiro-adv.vercel.app/'
  }
};

export const SLIDE1_HIGHLIGHTS = [
  { id: '1', title: 'Landing Page Profissional', desc: 'Design exclusivo, alta velocidade e conversão', icon: 'Globe' },
  { id: '2', title: 'Integração com WhatsApp', desc: 'Atendimento instantâneo com um clique', icon: 'MessageSquare' },
  { id: '3', title: 'Assistente Virtual com IA', desc: 'Triagem inteligente inicial 24h por dia', icon: 'Bot' },
  { id: '4', title: 'SEO Básico', desc: 'Otimização para busca local e Google', icon: 'Search' },
  { id: '5', title: 'Presença Digital Profissional', desc: 'Posicionamento de autoridade no direito', icon: 'ShieldCheck' }
];

export const SLIDE2_CHALLENGES = [
  {
    id: 'c1',
    title: 'Procuram advogados no Google',
    description: 'Sem um site próprio otimizado, o escritório perde relevância para concorrentes bem posicionados na busca.',
    stat: '87%',
    statLabel: 'dos clientes iniciam por buscas no Google',
    icon: 'Search'
  },
  {
    id: 'c2',
    title: 'Contato fora do horário comercial',
    description: 'Muitos clientes com emergências ou dúvidas procuram o escritório à noite ou aos fins de semana.',
    stat: '42%',
    statLabel: 'dos contatos chegam após as 18h',
    icon: 'Clock'
  },
  {
    id: 'c3',
    title: 'Dúvidas iniciais antes da consulta',
    description: 'Clientes precisam saber se o caso deles é atendido antes de agendarem formalmente uma reunião.',
    stat: '100%',
    statLabel: 'precisam de triagem de admissão',
    icon: 'HelpCircle'
  },
  {
    id: 'c4',
    title: 'Desistem sem resposta rápida',
    description: 'Quando não recebem atenção imediata, procuram outro profissional da mesma área em minutos.',
    stat: '5x',
    statLabel: 'mais chances de fechamento com resposta em <5 min',
    icon: 'AlertTriangle'
  }
];

export const SLIDE3_FLOW_STEPS: FlowStep[] = [
  {
    stepNumber: 1,
    title: 'Cliente procura no Google',
    description: 'Encontra o escritório com posicionamento profissional e clica no link.',
    iconName: 'Search',
    tag: 'Descoberta'
  },
  {
    stepNumber: 2,
    title: 'Acessa o site da Dra. Giovanna',
    description: 'Página moderna, confiável e com argumentos de autoridade jurídica.',
    iconName: 'Globe',
    tag: 'Autoridade'
  },
  {
    stepNumber: 3,
    title: 'Clica no WhatsApp',
    description: 'Botão de atendimento imediato e visível em todas as seções do site.',
    iconName: 'MessageSquare',
    tag: 'Conversão'
  },
  {
    stepNumber: 4,
    title: 'Assistente Virtual atende imediatamente',
    description: 'Acolhe o cliente em segundos, 24 horas por dia, com empatia e educação.',
    iconName: 'Bot',
    tag: 'Atendimento 24h'
  },
  {
    stepNumber: 5,
    title: 'Coleta informações iniciais',
    description: 'Faz as perguntas essenciais do caso para preparar o histórico jurídico.',
    iconName: 'FileText',
    tag: 'Triagem IA'
  },
  {
    stepNumber: 6,
    title: 'Encaminha para análise da advogada',
    description: 'A Dra. Giovanna recebe o resumo estruturado e pronto para consulta jurídica.',
    iconName: 'CheckCircle2',
    tag: 'Pronto para Atuação'
  }
];

export const BEFORE_AFTER_FEATURES: ComparisonFeature[] = [
  {
    feature: 'Impressão Profissional e Confiança',
    antes: 'Árvore genérica de links (Linktree), sem identidade visual própria.',
    depois: 'Portal jurídico de alta autoridade, com design sob medida para a Dra. Giovanna.',
    isUpgrade: true
  },
  {
    feature: 'Posicionamento no Google (SEO)',
    antes: 'Não é indexado para palavras-chave jurídicas nem busca local.',
    depois: 'Otimizado com SEO, Google Business Profile e Search Console.',
    isUpgrade: true
  },
  {
    feature: 'Atendimento e Triagem Automática',
    antes: 'Apenas link para WhatsApp (exige que o cliente saiba o que escrever).',
    depois: 'Assistente Inteligente que acolhe, entende áudio/texto e tria o caso.',
    isUpgrade: true
  },
  {
    feature: 'Apresentação de Áreas de Atuação',
    antes: 'Sem espaço para explicar especialidades ou diferenciais.',
    depois: 'Seções dedicadas explicando cada direito e transmitindo segurança.',
    isUpgrade: true
  },
  {
    feature: 'Métricas e Analytics',
    antes: 'Estatísticas básicas de cliques no link.',
    depois: 'Google Analytics completo com rastreamento de conversões e leads.',
    isUpgrade: true
  }
];

export const SLIDE5_BENEFITS: BenefitItem[] = [
  {
    id: 'b1',
    title: 'Atendimento 24 horas',
    description: 'Possíveis clientes recebem resposta imediata, seja em fins de semana, feriados ou fora do horário comercial.',
    metricLabel: '100% de disponibilidade',
    iconName: 'Clock'
  },
  {
    id: 'b2',
    title: 'Mais profissionalismo',
    description: 'Presença digital moderna e confiável, compatível com a excelência do escritório da Dra. Giovanna Peleteiro.',
    metricLabel: 'Autoridade digital elevada',
    iconName: 'Award'
  },
  {
    id: 'b3',
    title: 'Mais agilidade',
    description: 'A triagem inicial reduz tempo gasto com perguntas repetitivas, direcionando o foco para questões estratégicas.',
    metricLabel: 'Economia de 60% em triagem',
    iconName: 'Zap'
  },
  {
    id: 'b4',
    title: 'Melhor organização',
    description: 'Informações importantes chegam estruturadas ao WhatsApp do escritório, prontas para análise da advogada.',
    metricLabel: 'Dossiê inicial estruturado',
    iconName: 'FolderCheck'
  },
  {
    id: 'b5',
    title: 'Mais oportunidades',
    description: 'Nenhum contato fica sem resposta inicial, aumentando a taxa de conversão de visitantes em clientes reais.',
    metricLabel: 'Máximo aproveitamento de leads',
    iconName: 'TrendingUp'
  }
];

export const SLIDE6_IMPLANTACAO: DeliverableItem[] = [
  {
    id: 'i1',
    title: 'Landing Page Profissional',
    description: 'Página exclusiva com design moderno, transmitindo alta confiabilidade e autoridade jurídica.',
    category: 'implantacao',
    iconName: 'Layout'
  },
  {
    id: 'i2',
    title: 'Design Responsivo',
    description: 'Visualização perfeita e rápida em celulares, tablets e computadores.',
    category: 'implantacao',
    iconName: 'Smartphone'
  },
  {
    id: 'i3',
    title: 'Integração com WhatsApp',
    description: 'Botões de contato flutuantes e direcionamento imediato para o canal de atendimento.',
    category: 'implantacao',
    iconName: 'MessageSquare'
  },
  {
    id: 'i4',
    title: 'Assistente Virtual com IA',
    description: 'Robô inteligente configurado para acolhimento e triagem inicial de contatos 24h.',
    category: 'implantacao',
    iconName: 'Bot'
  },
  {
    id: 'i5',
    title: 'Formulário de Contato',
    description: 'Alternativa prática para clientes que preferem enviar detalhes por e-mail ou formulário.',
    category: 'implantacao',
    iconName: 'FileText'
  },
  {
    id: 'i6',
    title: 'SEO Básico',
    description: 'Otimização de títulos, descrições e meta tags para os buscadores e Google.',
    category: 'implantacao',
    iconName: 'Search'
  },
  {
    id: 'i7',
    title: 'Configuração Google Business Profile',
    description: 'Ajuste e otimização do perfil do escritório no Google Maps e ficha comercial.',
    category: 'implantacao',
    iconName: 'MapPin'
  },
  {
    id: 'i8',
    title: 'Configuração Google Search Console',
    description: 'Cadastro do site no índice oficial do Google para acompanhamento de indexação.',
    category: 'implantacao',
    iconName: 'BarChart2'
  },
  {
    id: 'i9',
    title: 'Configuração Google Analytics',
    description: 'Instalação de ferramentas de medição de visitantes, fontes de tráfego e conversões.',
    category: 'implantacao',
    iconName: 'PieChart'
  }
];

export const SLIDE7_MENSAL: DeliverableItem[] = [
  {
    id: 'm1',
    title: 'Hospedagem de Alta Performance',
    description: 'Servidor rápido, seguro e com certificado SSL incluído para o site.',
    category: 'mensal',
    iconName: 'Server'
  },
  {
    id: 'm2',
    title: 'Monitoramento da Plataforma',
    description: 'Vigilância contínua para garantir 99,9% de disponibilidade do site e robô.',
    category: 'mensal',
    iconName: 'Activity'
  },
  {
    id: 'm3',
    title: 'Ajustes Básicos',
    description: 'Suporte para atualizações pontuais de informações operacionais.',
    category: 'mensal',
    iconName: 'Settings'
  },
  {
    id: 'm4',
    title: 'Pequenas Alterações de Conteúdo',
    description: 'Atualização de textos, telefones, horários ou comunicados do escritório.',
    category: 'mensal',
    iconName: 'Edit3'
  },
  {
    id: 'm5',
    title: 'Suporte Prioritário',
    description: 'Atendimento direto para solucionar dúvidas e demandas técnicas.',
    category: 'mensal',
    iconName: 'LifeBuoy'
  },
  {
    id: 'm6',
    title: 'Atualizações Técnicas',
    description: 'Manutenção preventiva e de segurança na estrutura do site e frameworks.',
    category: 'mensal',
    iconName: 'Shield'
  },
  {
    id: 'm7',
    title: 'Acompanhamento do Agente de IA',
    description: 'Supervisão e ajustes evolutivos nas respostas do assistente inteligente.',
    category: 'mensal',
    iconName: 'Sparkles'
  }
];

export const INVESTMENT_SUMMARY = {
  initial: {
    label: 'Investimento Inicial',
    valueFormatted: 'R$ 1.600,00',
    subtitle: 'Implantação completa do ecossistema digital',
    paymentNote: 'Condições flexíveis de pagamento para o início do projeto'
  },
  monthly: {
    label: 'Plano Mensal',
    valueFormatted: 'R$ 299,00',
    subtitle: 'Manutenção, hospedagem, suporte e evolução contínua',
    paymentNote: 'Início após a entrega e publicação do site'
  }
};

export const EXPECTED_RESULTS = [
  'Fortalece a imagem e a autoridade do escritório no meio digital;',
  'Melhora drasticamente o atendimento inicial com tempo de resposta em segundos;',
  'Aumenta a disponibilidade para potenciais clientes 24 horas por dia, 7 dias por semana;',
  'Reduz tempo gasto com atendimentos repetitivos e triagem manual;',
  'Prepara o escritório para crescer de forma escalável com apoio da tecnologia.'
];
