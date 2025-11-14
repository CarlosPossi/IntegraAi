export interface Task {
  id: string
  title: string
  description: string
  category: string
}

export const AGENT_TASKS: Record<string, Task[]> = {
  analyst: [
    {
      id: "a1",
      title: "Analisar relatório trimestral",
      description: "Analise os dados de vendas do Q3 e identifique tendências",
      category: "Análise",
    },
    {
      id: "a2",
      title: "Dashboard de métricas KPI",
      description: "Crie um dashboard com as métricas-chave de desempenho",
      category: "Visualização",
    },
    {
      id: "a3",
      title: "Segmentação de cliente",
      description: "Segmente clientes por comportamento de compra",
      category: "Dados",
    },
  ],
  manager: [
    {
      id: "m1",
      title: "Planejar sprint da próxima semana",
      description: "Organize tarefas e defina prioridades para o sprint",
      category: "Planejamento",
    },
    {
      id: "m2",
      title: "Acompanhamento de projetos",
      description: "Verifique o progresso de todos os projetos em andamento",
      category: "Monitoramento",
    },
    {
      id: "m3",
      title: "Calendário de eventos de equipe",
      description: "Organize reuniões e eventos da equipe para este mês",
      category: "Coordenação",
    },
  ],
  content: [
    {
      id: "c1",
      title: "Redação de post LinkedIn",
      description: "Escreva um post engajador sobre nossa nova feature",
      category: "Redes Sociais",
    },
    {
      id: "c2",
      title: "Blog post de SEO",
      description: "Crie um artigo otimizado para SEO sobre best practices",
      category: "Blog",
    },
    {
      id: "c3",
      title: "Copywriting de email marketing",
      description: "Escreva uma série de emails para campanha de conversão",
      category: "Email",
    },
  ],
  developer: [
    {
      id: "d1",
      title: "Revisar pull request",
      description: "Revise e aprove o código da branch de feature",
      category: "Code Review",
    },
    {
      id: "d2",
      title: "Refatorar módulo de autenticação",
      description: "Melhore a performance e segurança do sistema auth",
      category: "Refatoração",
    },
    {
      id: "d3",
      title: "Corrigir bugs críticos",
      description: "Resolva os 3 bugs críticos reportados esta semana",
      category: "Bug Fix",
    },
  ],
  strategist: [
    {
      id: "s1",
      title: "Análise competitiva 2024",
      description: "Analise estratégias dos competidores principais",
      category: "Mercado",
    },
    {
      id: "s2",
      title: "Planejamento de crescimento",
      description: "Defina estratégia de expansão para novos mercados",
      category: "Estratégia",
    },
    {
      id: "s3",
      title: "Roadmap de produto",
      description: "Crie roadmap de features para os próximos 6 meses",
      category: "Produto",
    },
  ],
  support: [
    {
      id: "sp1",
      title: "Check-in pessoal com time",
      description: "Tenha uma conversa 1:1 com cada membro da equipe",
      category: "Relacionamento",
    },
    {
      id: "sp2",
      title: "Workshop de bem-estar",
      description: "Organize uma sessão de mindfulness com o time",
      category: "Bem-estar",
    },
    {
      id: "sp3",
      title: "Programa de desenvolvimento",
      description: "Mapeie oportunidades de crescimento profissional",
      category: "Desenvolvimento",
    },
  ],
  psychologist: [
    {
      id: "psy1",
      title: "Teste de nível de estresse",
      description: "Faça uma avaliação do seu nível de estresse atual e identifique gatilhos",
      category: "Avaliação",
    },
    {
      id: "psy2",
      title: "Técnicas de gerenciamento de ansiedade",
      description: "Aprenda técnicas práticas para lidar com ansiedade no trabalho",
      category: "Técnicas",
    },
    {
      id: "psy3",
      title: "Rotina de bem-estar diária",
      description: "Monte uma rotina equilibrada que inclua pausas e exercícios",
      category: "Bem-estar",
    },
    {
      id: "psy4",
      title: "Conversa sobre síndrome de burnout",
      description: "Reconheça sinais de burnout e estratégias de prevenção",
      category: "Saúde Mental",
    },
    {
      id: "psy5",
      title: "Trabalhe seu equilíbrio vida-trabalho",
      description: "Estabeleça limites saudáveis entre trabalho e vida pessoal",
      category: "Equilíbrio",
    },
  ],
}
