export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  iconName: 'Layout' | 'Smartphone' | 'Cpu' | 'Wrench';
  tags: string[];
  features: string[];
  highlight: string;
}

export const PROFILE_INFO = {
  name: 'datechnologia',
  brandName: 'datechnologia',
  title: 'Soluções em Tecnologia & Engenharia de Software',
  phoneDisplay: '(61) 99948-7325',
  phoneRaw: '5561999487325',
  whatsappUrl: 'https://wa.me/5561999487325',
  email: 'coddeqs@gmail.com',
  instagramUrl: 'https://www.instagram.com/da.technologia/',
  instagramHandle: '@da.technologia',
  location: 'Brasília - DF (Atendimento para todo o Brasil)',
  availability: 'Disponível para Novos Projetos',
  bio: 'Desenvolvemos soluções digitais sob medida para empresas e empreendedores: desde sites rápidos e sistemas de gestão até aplicativos de celular e automações com equipamentos conectados. Nosso compromisso é entregar tecnologia funcional, estável e que gere economia de tempo e aumento de vendas.',
  motto: 'Transformando necessidades reais em tecnologia eficiente, clara e descomplicada para o seu negócio.'
};

export const TYPEWRITER_PHRASES = [
  'Sites & Sistemas Web',
  'Aplicativos para Celular',
  'Sistemas de Gestão',
  'Automação & IoT',
  'Manutenção de Software'
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-pc',
    title: 'Criação de Sites e Sistemas Web',
    shortDesc: 'Sites modernos, portais de clientes e sistemas sob medida para organizar e expandir seu negócio.',
    description: 'Desenvolvimento de sites institucionais, lojas virtuais, painéis de controle e plataformas web completas para você gerenciar clientes, vendas e pedidos de forma prática.',
    iconName: 'Layout',
    tags: ['Sites Institucionais', 'Painéis Administrativos', 'Sistemas de Gestão', 'Plataformas Web'],
    features: [
      'Visual moderno que funciona perfeitamente no celular e no computador',
      'Painel de controle fácil de usar para administrar seus dados',
      'Alta velocidade de carregamento para reter mais visitantes',
      'Segurança para proteger as informações da sua empresa'
    ],
    highlight: 'Ideal para empresas que querem profissionalizar sua presença digital e processos'
  },
  {
    id: 'mobile',
    title: 'Aplicativos para Celular (Android e iPhone)',
    shortDesc: 'Aplicativos sob medida na palma da mão para atender seus clientes ou sua equipe em campo.',
    description: 'Criação de aplicativos móveis práticos e intuitivos para aproximar seu público da sua marca, receber pedidos, enviar notificações instantâneas e organizar atendimentos.',
    iconName: 'Smartphone',
    tags: ['Aplicativos Android', 'Aplicativos iPhone / iOS', 'Notificações Push', 'Modo Offline'],
    features: [
      'Design amigável e fácil para qualquer pessoa usar sem complicação',
      'Envio de avisos e notificações diretamente para o celular do cliente',
      'Funcionamento rápido e capacidade de salvar informações mesmo sem internet',
      'Auxílio completo na publicação na Google Play e App Store'
    ],
    highlight: 'Aumente o engajamento e a praticidade dos seus clientes com um app próprio'
  },
  {
    id: 'iot-hardware',
    title: 'Automação e Dispositivos Conectados (IoT)',
    shortDesc: 'Conecte máquinas, sensores e equipamentos à internet para controle remoto e relatórios em tempo real.',
    description: 'Soluções inteligentes para automatizar processos físicos: leitura de sensores, acionamento de máquinas à distância e monitoramento constante sem depender de trabalho manual.',
    iconName: 'Cpu',
    tags: ['Sensores Inteligentes', 'Acionamento Remoto', 'Automação Comercial', 'Painéis de Monitoramento'],
    features: [
      'Acompanhe equipamentos e medições em tempo real pela tela do celular ou PC',
      'Alertas automáticos quando algo sair do padrão esperado',
      'Redução de custos e eliminação de tarefas manuais repetitivas',
      'Integração direta entre equipamentos físicos e o sistema da empresa'
    ],
    highlight: 'Controle total da sua operação à distância com total precisão'
  },
  {
    id: 'eng-refactor',
    title: 'Manutenção, Melhorias e Correções',
    shortDesc: 'Acelere programas lentos, resolva problemas técnicos e adicione novos recursos ao seu software.',
    description: 'Diagnóstico e conserto de erros em sistemas que você já utiliza, melhoria de desempenho para acabar com a lentidão e desenvolvimento de novas funcionalidades sob demanda.',
    iconName: 'Wrench',
    tags: ['Correção de Falhas', 'Aceleração de Sistemas', 'Novos Recursos', 'Suporte Técnico'],
    features: [
      'Eliminação de travamentos e erros que atrapalham o dia a dia',
      'Otimização para deixar o sistema visivelmente mais rápido',
      'Inclusão de relatórios, novas telas e integrações com outros serviços',
      'Atendimento direto e transparente sem intermediários'
    ],
    highlight: 'Recupere a tranquilidade da sua equipe com um sistema estável e veloz'
  }
];

export const ESTIMATOR_SERVICES = [
  { id: 'web', name: 'Site Profissional ou Sistema Web', baseDays: 14, icon: 'Globe' },
  { id: 'mobile', name: 'Aplicativo para Celular (Android & iOS)', baseDays: 20, icon: 'Smartphone' },
  { id: 'pc', name: 'Software para Computador (Windows / Linux)', baseDays: 15, icon: 'Monitor' },
  { id: 'iot', name: 'Automação e Dispositivos Conectados (IoT)', baseDays: 18, icon: 'Cpu' },
  { id: 'full', name: 'Solução Completa (Sistema Web + App + Automação)', baseDays: 30, icon: 'Layers' }
];

export const ESTIMATOR_FEATURES = [
  { id: 'auth', name: 'Área de Login e Cadastro de Usuários', factor: 1.15 },
  { id: 'realtime', name: 'Atualizações Instantâneas em Tempo Real', factor: 1.2 },
  { id: 'payment', name: 'Recebimento de Pagamentos (Pix e Cartão)', factor: 1.2 },
  { id: 'sensors', name: 'Conexão com Sensores e Equipamentos Físicos', factor: 1.25 },
  { id: 'offline', name: 'Funcionamento Mesmo Sem Conexão à Internet', factor: 1.2 },
  { id: 'reports', name: 'Geração de Relatórios e Gráficos Gerenciais', factor: 1.15 },
  { id: 'admin', name: 'Painel de Administração Completo', factor: 1.2 }
];

