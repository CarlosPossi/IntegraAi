import type { Agent } from "@/components/dashboard"

const MOCK_RESPONSES: Record<string, Record<string, string>> = {
  analyst: {
    "Analisar relatório trimestral": `Análise do Relatório Trimestral - Q3 2024

Segue abaixo os insights principais dos dados de vendas:

📊 **Principais Descobertas:**
• Crescimento de 23% em vendas comparado a Q2
• Categoria de produtos premium teve aumento de 34%
• Taxa de retenção de clientes subiu para 87%

📈 **Tendências Identificadas:**
• Pico de vendas ocorreu na semana de 15-21 de setembro
• Clientes adquiridos em agosto tiveram lifetime value 40% maior
• Padrão sazonal confirma-se em todos os segmentos

💡 **Recomendações:**
1. Aumentar marketing em produtos premium
2. Intensificar campanhas na semana crítica
3. Implantar programa de fidelização para novos clientes
4. Monitorar taxa de conversão em tempo real

Próximas ações: Apresentar insights detalhados em reunião executiva na próxima segunda-feira.`,

    "Dashboard de métricas KPI": `Proposta de Dashboard de KPIs - Design e Estrutura

🎯 **Métricas Principais a Incluir:**
1. Revenue Total (com comparação MoM)
2. Customer Acquisition Cost (CAC)
3. Lifetime Value (LTV)
4. Churn Rate
5. Net Promoter Score (NPS)

📊 **Estrutura do Dashboard:**
- Visão executiva (topo): números principais em cards grandes
- Gráficos de tendência: últimos 12 meses
- Segmentação: por canal, por produto, por geografia
- Alertas: desvios de meta em tempo real

🛠️ **Ferramentas Recomendadas:**
• Tableau ou Power BI para visualizações
• Integração com Google Analytics
• Atualização automática diária

📅 **Timeline:**
- Design: 1 semana
- Implementação: 2 semanas
- Testes e ajustes: 1 semana`,

    "Segmentação de cliente": `Análise de Segmentação de Clientes

Baseado em comportamento de compra, identifico 5 segmentos principais:

🔵 **Segmento 1 - Power Users (15%)**
- Alto ticket médio ($2.500+)
- Compra frequência: 2-3x/mês
- Taxa de retenção: 95%
- Recomendação: VIP treatment, acesso exclusivo

🟢 **Segmento 2 - Regular Buyers (35%)**
- Ticket médio: $500-1.000
- Compra frequência: 1x/mês
- Taxa de retenção: 75%
- Recomendação: Programas de loyalty

🟡 **Segmento 3 - Occasional (30%)**
- Ticket médio: $200-500
- Compra esporádica
- Taxa de retenção: 45%
- Recomendação: Automação de email

🔴 **Segmento 4 - At Risk (15%)**
- Última compra há 90+ dias
- Ticket decrescente
- Taxa de retenção: 20%
- Recomendação: Campanhas de reativação

⚪ **Segmento 5 - Window Shoppers (5%)**
- Baixo valor de compra
- Sem compras recorrentes
- Taxa de retenção: 10%
- Recomendação: Monitorar ou abandonar`,
  },

  manager: {
    "Planejar sprint da próxima semana": `📋 Planejamento de Sprint - Próxima Semana

**Sprint Goal:** Entregar 3 features e reduzir backlog técnico

✅ **Tarefas por Prioridade:**

[CRÍTICO] P0 - 3 tarefas
• Corrigir bug de login (Tech Dev - 8h)
• Implementar nova API (Tech Dev - 12h)
• Testes de integração (QA - 6h)

[ALTO] P1 - 5 tarefas
• Design de dashboard (Design - 10h)
• Documentação de API (Tech Dev - 5h)
• Otimização de banco (Tech Dev - 8h)
• Review de código (Senior - 4h)
• Atualizar roadmap (PM - 3h)

[MÉDIO] P2 - 4 tarefas
• Refatoração de módulo (Tech Dev - 10h)
• Testes unitários (QA - 8h)
• Documentação de features (Content - 5h)
• Preparar release notes (Product - 3h)

📊 **Capacidade da Equipe:**
- Dev Team: 80h disponíveis
- QA Team: 40h disponíveis
- Equipe: 165h planejadas vs 120h disponíveis → Ajuste necessário`,

    "Acompanhamento de projetos": `Relatório de Acompanhamento de Projetos - Semana Atual

🟢 **Projetos no Prazo (3)**
✓ Projeto A: 75% completo, entrega em 7 dias
✓ Projeto B: 100% completo, em produção
✓ Projeto C: 60% completo, no schedule

🟡 **Projetos em Atenção (2)**
⚠ Projeto D: 45% completo, risco de atraso
  → Recomendação: Alocar 2 devs extras
⚠ Projeto E: 50% completo, aguardando feedback do cliente
  → Ação: Contatar cliente para aprovação

🔴 **Projetos Críticos (1)**
❌ Projeto F: 20% completo, 5 dias de atraso
  → Causa: Dependência externa não resolvida
  → Ação Imediata: Escalação para CTO

📅 **Próximas Ações:**
- Daily standup 9h de amanhã
- Reunião de risco sexta-feira 14h
- Ajustes de alocação se necessário`,

    "Calendário de eventos de equipe": `Calendário de Eventos - Próximo Mês

📅 **Reuniões Regulares:**
- Seg/Qua/Sex 09:30 - Daily Standup (15min)
- Ter 14:00 - Sprint Planning (2h)
- Qui 16:00 - Retrospectiva (1h)

🎯 **Eventos Estratégicos:**
- 10/Nov (Seg) - Kickoff de Q4 (2h)
- 15/Nov (Sab) - Team Outing - Almoço em equipe
- 22/Nov (Sab) - Workshop de Inovação (4h)

💼 **Apresentações:**
- 05/Nov - Demo para Stakeholders
- 12/Nov - Apresentação para Executivos

🎉 **Eventos Especiais:**
- 01/Nov - Kick-off do novo projeto
- 30/Nov - Celebration da conclusão de P1

✅ Todos os eventos já foram adicionados ao calendário corporativo!`,
  },

  content: {
    "Redação de post LinkedIn": `Aqui está uma versão engajadora do post:

---

🚀 Anunciamos o lançamento de nossa nova feature revolução!

Passamos os últimos 6 meses ouvindo feedback de nossos clientes e hoje temos o prazer de apresentar a solução que todos estavam esperando.

✨ O que muda:
→ Aumento de produtividade em 40%
→ Integração com suas ferramentas favoritas
→ Interface intuitiva e responsiva
→ Suporte 24/7

Já temos +500 early adopters testando e adorando! A satisfação deles nos motivou a melhorar ainda mais.

🎁 Promoção de lançamento: 50% off no primeiro mês para quem se inscrever até amanhã!

Quer saber mais? Link na bio!

#inovação #tecnologia #produtividade

---

💡 Dicas de distribuição:
• Postar terça/quarta/quinta entre 10-12h
• Responder todos os comentários nos primeiros 30min
• Impulsionar com 💰 para atingir 100k+ pessoas`,

    "Blog post de SEO": `Estrutura de Blog Post Otimizado para SEO

📝 **Título:** "10 Estratégias de Produtividade que Aumentam ROI em 40%"
Objetivo SEO: Atingir 1º posição para "estratégias de produtividade"

🎯 **Estrutura Recomendada:**

H1: 10 Estratégias de Produtividade que Aumentam ROI em 40%

Introdução (100 palavras):
- Hook: Estatística relevante
- Promessa de valor
- Visualização de resultado

H2: 1. Priorização com Matriz de Eisenhower
Conteúdo: 200 palavras + imagem + exemplo

[Repetir padrão para todas as 10 estratégias]

H2: Como Implementar Todas as 10
Checklist prático

H2: Ferramentas Recomendadas
Lista com links internos

Conclusão com CTA

📊 **Otimizações SEO:**
• Palavra-chave primária em H1, H2s, primeiros 100 caracteres
• Meta description: 150-160 caracteres
• 20+ imagens com alt text otimizado
• Links internos: mínimo 5
• Tamanho: 2.000-3.000 palavras
• Readability score: Flesch > 60`,

    "Copywriting de email marketing": `Série de Emails - Campanha de Conversão

📧 **Email 1 - Gatilho (Day 1)** - Taxa esperada: 35% open
Assunto: "Você está perdendo 40% de produtividade"
Estrutura: Problema → Curiosidade → CTA (webinar gratuito)

📧 **Email 2 - Educação (Day 3)** - Taxa esperada: 25% open
Assunto: "3 clientes aumentaram faturamento em 6 meses"
Estrutura: Case study → Social proof → CTA (trial grátis)

📧 **Email 3 - FOMO (Day 5)** - Taxa esperada: 20% open
Assunto: "Última chance: 50% de desconto termina hoje"
Estrutura: Urgência → Benefícios → CTA (botão destacado)

📧 **Email 4 - Reengajamento (Day 7)** - Taxa esperada: 15% open
Assunto: "Você recebe alguma ajuda para começar?"
Estrutura: Suporte → Testimonial → CTA (agendar demo)

📊 **Métricas Esperadas:**
• Open rate: 28% média
• Click rate: 8% média
• Conversion rate: 2.5% esperada
• ROI estimado: 400%

🎯 Próximo passo: A/B testar subject lines dos emails 1 e 2`,
  },

  developer: {
    "Revisar pull request": `Revisão de Pull Request - Feedback Técnico

✅ **Pontos Positivos:**
• Código bem estruturado e legível
• Testes unitários abrangentes (95% coverage)
• Commits com mensagens claras
• Sem warnings no linter

⚠️ **Sugestões de Melhorias:**

1. Performance - Linha 234
   Considere usar memoization para evitar re-renders
   
2. Segurança - Linha 189
   Validar entrada do usuário antes de usar em query SQL
   
3. Type Safety - Linha 156
   Adicionar tipos mais específicos ao invés de 'any'

4. Documentação - Função processData()
   Adicionar JSDoc com @param e @returns

💡 **Recomendações Gerais:**
• Refatorar calculateTotal() em método separado
• Adicionar testes de integração
• Incluir comentários para lógica complexa

📋 **Checklist antes de merge:**
□ Remover console.logs
□ Atualizar testes
□ Rodar build local
□ Validar em staging

Status: Aprovado com ajustes menores ✓`,

    "Refatorar módulo de autenticação": `Plano de Refatoração - Módulo de Autenticação

🎯 **Objetivos:**
• Melhorar performance em 30%
• Aumentar segurança (rate limiting, token expiration)
• Reduzir código duplicado
• Melhorar cobertura de testes

📋 **Ações Específicas:**

1️⃣ **Separação de Responsabilidades**
   - TokenManager (geração, validação)
   - PasswordManager (hash, compare)
   - SessionManager (gerenciar sessões)

2️⃣ **Implementações de Segurança**
   - Rate limiting: 5 tentativas/15min
   - Token expiration: 1h
   - Refresh token: 7 dias
   - CSRF protection

3️⃣ **Performance**
   - Cache de sessões com Redis
   - Lazy loading de permissões
   - Índices no banco de dados

4️⃣ **Testes**
   - 100% coverage de casos críticos
   - Testes de segurança
   - Testes de carga

📊 **Timeline:**
• Semana 1: Design e aprovação
• Semana 2-3: Implementação
• Semana 4: Testes e validação
• Semana 5: Deploy gradual`,

    "Corrigir bugs críticos": `Triagem de Bugs Críticos - Semana Atual

🔴 **Bug 1 - CRÍTICO** [ID: #2847]
Problema: Perda de dados ao fazer upload
Impacto: 50+ usuários afetados
Severidade: P0 - Bloqueador

Causa raiz: Memory leak em processamento de arquivo
Solução: 
✓ Implementar streaming em vez de buffer
✓ Adicionar validação de tamanho
✓ Teste com arquivo 1GB

Tempo estimado: 4 horas
Status: Em progresso

🔴 **Bug 2 - CRÍTICO** [ID: #2851]
Problema: API retorna 500 em picos de tráfego
Impacto: 200+ usuários/hora
Severidade: P0 - Bloqueador

Causa raiz: Query N+1 em endpoint popular
Solução:
✓ Implementar eager loading
✓ Adicionar caching
✓ Otimizar índices

Tempo estimado: 3 horas
Status: Não iniciado

⚠️ **Bug 3 - ALTO** [ID: #2849]
Problema: Layout quebrado em Safari mobile
Impacto: 15% dos usuários mobile
Severidade: P1

Causa raiz: CSS compatibility issue
Solução:
✓ Testar em Safari real
✓ Usar fallbacks CSS
✓ Atualizar polyfills

Tempo estimado: 2 horas
Status: Não iniciado`,
  },

  strategist: {
    "Análise competitiva 2024": `Análise Competitiva - Panorama do Mercado 2024

🎯 **Competidores Principais:**

1. **Competidor A** - Market Leader
   • Market share: 35%
   • Forças: Marca forte, grande rede
   • Fraquezas: Interface desatualizada
   • Oportunidade: Inovar em UX

2. **Competidor B** - Rising Star
   • Market share: 18%
   • Forças: Tecnologia moderna, fundos de VC
   • Fraquezas: Suporte fraco, poucos casos de uso
   • Oportunidade: Fidelização de clientes

3. **Nosso Posicionamento**
   • Market share: 12% (crescimento 45% YoY)
   • Força diferencial: Melhor relação preço/valor
   • Alvo: SMBs em crescimento

📊 **Tendências do Mercado 2024:**
• Consolidação acelerada
• Foco em integração (APIs)
• Segurança como diferencial
• Adoção de AI/ML

🎲 **Riscos:**
• Preço de aquisição caindo 20%
• Novo competidor com financiamento
• Regulamentações aumentando custos

✨ **Recomendações Estratégicas:**
1. Expandir para novo segmento (enterprise)
2. Parcerias estratégicas com complementares
3. Investimento em produto (AI)
4. Aumentar brand awareness`,

    "Planejamento de crescimento": `Estratégia de Expansão - Próximos 12 Meses

🚀 **Objetivos Gerais:**
• Aumentar ARR de $2M para $5M (150% crescimento)
• Expandir para 3 novos mercados
• Aumentar market share de 12% para 20%

📍 **Mercados Alvo:**

**Mercado 1 - América Latina (Prioridade 1)**
• Tamanho: $500M mercado TAM
• Execução: Q1-Q2
• Investimento: $300k
• Target: $500k ARR em 12 meses

**Mercado 2 - Europa (Prioridade 2)**
• Tamanho: $2B mercado TAM
• Execução: Q2-Q3
• Investimento: $500k
• Target: $800k ARR em 12 meses

**Mercado 3 - Segmento Enterprise (Prioridade Alta)**
• Tamanho: $3B mercado TAM
• Execução: Q1-Q4
• Investimento: $200k
• Target: $1.2M ARR em 12 meses

💰 **Investimento Total:** $1M
📈 **ROI Projetado:** 4:1

📅 **Milestones Críticos:**
• Q1: Preparação (localizações, conformidade)
• Q2: Lançamento em LATAM
• Q3: Lançamento na Europa
• Q4: Consolidação e expansão enterprise`,

    "Roadmap de produto": `Roadmap de Produto - Próximos 6 Meses

📅 **Q4 2024 - Foundation**

✨ Features:
• AI-powered recommendations (novo)
• Integração com Slack/Teams (novo)
• Analytics dashboard v2 (melhoria)

🎯 Objetivos:
• 30% aumento de engagement
• Reduzir churn para 3%

💰 Investimento: $400k

---

📅 **Q1 2025 - Enterprise**

✨ Features:
• SSO/SAML support (novo)
• Role-based access control (novo)
• Advanced reporting (novo)

🎯 Objetivos:
• 15 novos clientes enterprise
• $800k MRR adicional

💰 Investimento: $500k

---

📅 **Q2 2025 - Scale**

✨ Features:
• Mobile app (novo)
• API pública (novo)
• Marketplace de integrações (novo)

🎯 Objetivos:
• 100k+ usuários mobile
• $1.5M MRR total

💰 Investimento: $600k

---

🎲 **Riscos a Monitorar:**
• Delay em desenvolvimento
• Competição aumentada
• Mudança de prioridades do mercado`,
  },

  support: {
    "Check-in pessoal com time": `Guia de Check-in 1:1 - Próximas Reuniões

🎯 **Estrutura de Check-in (30 min):**

1️⃣ **Como você está?** (5 min)
   - Pergunta informal sobre semana
   - Criar ambiente de confiança

2️⃣ **Wins & Achievements** (5 min)
   - O que foi bem?
   - Reconhecer sucesso

3️⃣ **Challenges & Blockers** (10 min)
   - O que foi difícil?
   - Como posso ajudar?
   - Planejar ações de suporte

4️⃣ **Growth & Development** (7 min)
   - Oportunidades de aprendizado?
   - Metas para próximo período
   - Skillsets a desenvolver

5️⃣ **Feedback & Questions** (3 min)
   - Espaço aberto para feedback
   - Próximos passos

📋 **Schedule da Semana:**
• Seg 14:00 - Alice (Engineering)
• Ter 10:30 - Bob (Marketing)
• Qua 15:00 - Carol (Product)
• Qui 11:00 - Daniel (Design)
• Sex 09:30 - Emma (Operations)

💡 **Dicas Importantes:**
• Escutar mais que falar
• Ser genuíno e empático
• Fornecer suporte concreto
• Documentar ações

📌 Objetivo: Cada membro se sinta valorizado e apoiado!`,

    "Workshop de bem-estar": `Organização de Workshop - Mindfulness & Saúde Mental

📍 **Detalhes do Evento:**

Data: Próxima quinta-feira
Horário: 14:00-15:30 (90 minutos)
Local: Sala de conferências + virtual
Capacidade: 40 pessoas

👨‍🏫 **Facilitador:** Dr. Silva (Psicólogo)
Especialização: Mindfulness corporativo

📋 **Agenda:**

00:00-05:00 - Boas-vindas e contexto
05:00-15:00 - Introdução ao mindfulness
15:00-35:00 - Prática guiada de meditação
35:00-50:00 - Exercícios de respiração
50:00-70:00 - Discussão e Q&A
70:00-90:00 - Feedback e networking

🎁 **Materiais Fornecidos:**
• Apostila em PDF
• Áudio de meditação para casa
• App recomendado (Calm 1 mês grátis)

📢 **Divulgação:**
• Email convite: terça-feira
• Lembrete: dia do evento
• Registro online: até quarta

✅ **Checklist de Preparação:**
□ Confirmar facilitador
□ Testar tecnologia (Zoom/Teams)
□ Preparar materiais
□ Enviar convites
□ Lanches e bebidas

🎯 Esperado: 85%+ de satisfação!`,

    "Programa de desenvolvimento": `Mapa de Desenvolvimento Profissional - Opportunities 2024

🎯 **Objetivo:** Identificar e apoiar crescimento de cada um

👤 **Perfil 1 - Specialist → Senior**
Nome: Alice
Área: Engineering
Skillset alvo: Leadership, arquitetura
Ações:
• Mentoring com CTO (mensal)
• Curso de liderança (3 meses)
• Apresentações técnicas internas
Timeline: 6 meses

👤 **Perfil 2 - Individual Contributor → Manager**
Nome: Bob
Área: Marketing
Skillset alvo: Gestão, estratégia
Ações:
• Workshop de gestão
• Ajudante de PM em projeto piloto
• Feedback estruturado
Timeline: 9 meses

👤 **Perfil 3 - Career Pivot**
Nome: Carol
Área: Product → Business Development
Skillset alvo: Vendas, relacionamento
Ações:
• Acompanhamento com BD team
• Training em processode vendas
• Participar de reuniões com clientes
Timeline: 3 meses

📊 **Investimento em Desenvolvimento:**
• Cursos & certifications: $15k
• Mentoring: 40h/ano por mentor
• Conferências: 3 por ano
• Books & materials: $5k

🏆 **Benefícios Esperados:**
• Retenção aumenta 15%
• Engajamento aumenta 25%
• Promoções internas reduzem custos de hiring`,
  },

  psychologist: {
    "Teste de nível de estresse": `🧠 Avaliação de Nível de Estresse - Diagnóstico Personalizado

Para entender melhor seu nível de estresse, responda mentalmente a estas perguntas:

**Questões Rápidas:**
1. Quantas horas você dorme por noite? (ideal: 7-9)
2. Pratica exercício físico? Com que frequência?
3. Se sente irritado/frustrado facilmente?
4. Tem dificuldade de concentração?
5. Sente dores (cabeça, costas, pescoço)?

📊 **Interpretação dos Resultados:**

🟢 **Estresse Baixo (0-30%)**
Você está em um bom lugar! Continue mantendo seus hábitos saudáveis.
• Duração do sono: adequada
• Exercício regular
• Relações interpessoais positivas

🟡 **Estresse Moderado (31-60%)**
Sinais de alerta! Hora de implementar estratégias:
• Aumentar pausas durante o dia
• Praticar meditação (10min/dia)
• Estabelecer limites de trabalho
• Exercitar-se 3x/semana

🔴 **Estresse Alto (61-100%)**
Atenção! Você precisa de suporte:
• Procurar orientação profissional
• Conversas com RH/gestor
• Reduzir carga de trabalho
• Tratamento específico se necessário

🔗 **Próximo Passo:** Quer explorar técnicas de redução de estresse?`,

    "Técnicas de gerenciamento de ansiedade": `😌 Técnicas Científicas para Gerenciar Ansiedade no Trabalho

Vou compartilhar 5 técnicas comprovadas que você pode usar hoje mesmo:

**1. Técnica 4-7-8 (Respiração Calmante) - 2 minutos**
• Inspire por 4 contagens
• Prenda a respiração por 7 contagens
• Expire por 8 contagens
• Repita 4 vezes

Ideal para: Antes de reunião importante, quando sente o coração acelerado

**2. Escaneamento Corporal - 5 minutos**
• Sente-se confortavelmente
• Comece pelos pés, suba até a cabeça
• Note onde sente tensão
• Relaxe cada grupo muscular conscientemente

Ideal para: Manhã ao chegar no trabalho

**3. Técnica TIPP (Temperatura, Intensidade, Pacing, Pareamento)**
• Água fria no rosto (reduz ritmo cardíaco)
• Exercício intenso (20min libera endorfinas)
• Respiração lenta e ritmica
• Realizar com alguém confiável

Ideal para: Durante picos de ansiedade

**4. Distraçãofocada (5 Sentidos) - 3 minutos**
• 5 coisas que você VÊ
• 4 coisas que você TOCA
• 3 coisas que você OUVE
• 2 coisas que você CHEIRA
• 1 coisa que você PROVA

Ideal para: Quando sente despersonalização

**5. Restruturação Cognitiva - Pensamentos realistas**
Pensamento automático: "Vou falhar e todos vão saber"
↓
Evidência contra: "Já completei 100+ projetos com sucesso"
↓
Pensamento realista: "Posso não ser perfeita, mas sou capaz"

**⏰ Rotina Diária Recomendada:**
• 09:00 - 4-7-8 (2 min)
• 12:00 - Escaneamento (5 min)
• 15:00 - Pausa com movimento (10 min)
• 18:00 - 5 sentidos se necessário (3 min)

Total: 20 minutos para transformar seu dia! 🌟`,

    "Rotina de bem-estar diária": `✨ Rotina Equilibrada de Bem-estar para Funcionário Produtivo

Criei uma rotina que equilibra produtividade com saúde mental:

**⏰ MANHÃ - Energia e Foco (20 min antes do trabalho)**
06:00 - Acordar (sem snooze!)
06:05 - Hidratação (500ml água)
06:10 - Alongamento/yoga leve (10 min)
06:20 - Meditação (5 min) ou gratidão
06:30 - Café da manhã nutritivo
07:00 - Ducha
08:00 - Começar o trabalho revigorado

**💼 MANHÃ DE TRABALHO (9h00-12h00)**
09:00 - Peak time: tarefas complexas
09:50 - Mini-pausa (2 min): beber água, alongar
10:30 - Pausa técnica (10 min): caminhar, respirar
11:30 - Revisão do progresso

**🌤️ TARDE - Recarrega (12h00-14h00)**
12:00 - Almoço consciente (20 min) - DESCONECTE do celular!
12:30 - Pausa ativa (10 min): caminhada leve
13:00 - Retorno ao trabalho
13:30 - Tarefas criativas/comunicação

**💪 TARDE PRODUTIVA (14h00-18h00)**
14:00 - Reuniões/comunicação
15:00 - Pausa mindfulness (10 min)
15:15 - Tarefas administrativas
17:00 - Revisão de tarefas completadas
17:45 - Preparar lista de prioridades amanhã
18:00 - FIM DO EXPEDIENTE - Desconecte!

**🌙 NOITE - Recuperação (após trabalho)**
19:00 - Atividade física (30-60 min) ou lazer
20:00 - Jantar tranquilo com família
21:00 - Tempo com hobbies/leitura
22:00 - Desligar eletrônicos
22:30 - Dormir (7-9 horas)

**📋 Checklist Semanal:**
☑️ 3-4x exercício na semana
☑️ Mínimo 5 refeições conscientes
☑️ 1-2x atividade social
☑️ 1x natureza/ar livre
☑️ 2x atividade criativa/hobby
☑️ Noites com 7+ horas de sono
☑️ 1 dia com desconexão total de work

**🎯 Benefícios Esperados (4-6 semanas):**
• 40% mais energia
• 30% menos estresse
• Melhor qualidade de sono
• Produtividade aumenta 25%
• Relacionamentos melhoram`,

    "Conversa sobre síndrome de burnout": `🚨 Síndrome de Burnout - Reconhecimento e Prevenção

O burnout é exaustão emocional crônica causada pelo trabalho prolongado. É importante reconhecê-lo cedo:

**⚠️ 12 SINAIS DE ALERTA:**

1. **Exaustão Emocional**
   - Cansaço extremo mesmo após descanso
   - Dificuldade de motivação
   - Insônia ou insônia reversa

2. **Despersonalização**
   - Sentir-se desconectado do trabalho
   - Atitudes cínicas
   - Perda de empatia

3. **Redução de Realização**
   - Sentir-se ineficaz
   - Impotência
   - Auto-crítica excessiva

**Sintomas Físicos Comuns:**
• Dores crônicas (cabeça, costas, pescoço)
• Problemas GI (gastrite, colite)
• Pressão alta
• Infecções frequentes
• Ganho/perda de peso significativa

**Sintomas Comportamentais:**
• Isolamento social
• Aumento de álcool/café/cigarro
• Negligência pessoal
• Mudanças no padrão de sono
• Procrastinação extrema

**🛑 PREVENÇÃO - Ações Imediatas:**

**Nível 1 - Individual (você faz agora):**
□ Estabelecer horário de fim de trabalho
□ 1 dia por semana sem checar email
□ Exercício físico 3x/semana
□ Dormir 7+ horas
□ Atividades que trazem alegria
□ Conversas significativas com amigos

**Nível 2 - Laboral (conversa com gestor):**
□ Renegociar carga de trabalho
□ Redefinir prazos realistas
□ Delegação clara
□ Recursos adicionais
□ Mudança de projeto se necessário

**Nível 3 - Profissional (procurar ajuda):**
□ Psicólogo/psicoterapeuta
□ Médico clínico geral
□ RH da empresa (programas EAP)
□ Licença médica se crítico

**🌟 Estratégia de Recuperação:**
Se você já está em burnout:
• Semana 1-2: Desconexão total
• Semana 3-4: Atividades rejuvenescedoras
• Semana 5+: Reintegração gradual

📞 **Recursos:**
CVV: 188 (24h)
Terapia EAP (programa da empresa)
Médico especialista em saúde mental`,

    "Trabalhe seu equilíbrio vida-trabalho": `⚖️ Equilíbrio Vida-Trabalho: Guia Prático de Limites Saudáveis

Muitas pessoas confundem "separação" com "negligência". Você pode ser dedicado E ter vida pessoal!

**🚫 O QUE EU PRECISO PARAR DE FAZER:**

1. **Trabalhar após expediente**
   ❌ Verificar email à noite
   ❌ Responder mensagens no Slack/WhatsApp
   ❌ Trabalhar no fim de semana
   ✅ Horário claro: 9-18h (ou seu horário)

2. **Levar trabalho para férias**
   ❌ "Só vou verificar email rapidinho"
   ❌ "Vou fazer uma call rápida"
   ✅ Férias = DESCONEXÃO TOTAL

3. **Sacrificar saúde por deadlines**
   ❌ Pular almoço por "falta de tempo"
   ❌ Dormir 4 horas para entregar
   ✅ Saúde sempre em primeiro lugar

4. **Dizer SIM para tudo**
   ❌ "Posso fazer mais esse projeto?"
   ❌ "Claro, entrego em 24h"
   ✅ "Deixe-me verificar minha agenda"

5. **Comparação com colegas**
   ❌ "Ele trabalha nos finais de semana"
   ❌ "Ela não tira férias"
   ✅ Seu ritmo é seu ritmo

**✅ O QUE EU PRECISO COMEÇAR A FAZER:**

**1. Estabelecer Limites Claros**
• "Meu horário é 9h-18h"
• "Email: respondo até 24h durante dias úteis"
• "Fim de semana: somente emergências críticas"
• Comunique isso ao seu gestor!

**2. Proteger Seu Tempo Pessoal**
• Bloqueie na agenda momentos para você
• Hobbies, exercício, amigos, família
• São tão importantes quanto meetings

**3. Usar Seu Tempo de Descanso**
• Férias = 100% desconexão
• Feriados: não trabalhe
• Fins de semana: seus!

**4. Comunicação Clara com Gestor**
Frase mágica:
"Vejo que você valoriza dedicação. Eu também. 
Pesquisas mostram que descanso adequado AUMENTA produtividade em 25%.
Gostaria de estabelecer horários claros: 9-18h e desconexão real."

**5. Autodefesa Profissional**
Se cobram após expediente:
"Posso tratar isso primeira coisa amanhã"
"Vou verificar quando volto ao trabalho"

**📊 PLANO DE AÇÃO 30 DIAS:**

**Semana 1 - Conscientização**
• Anote: quanto tempo trabalha FORA do expediente
• Identifique: padrões problemáticos
• Reconheça: impacto na sua vida

**Semana 2-3 - Comunicação**
• Converse com gestor sobre horários
• Informe ao time sobre resposta de email
• Estabeleça regras no grupo de trabalho

**Semana 4 - Implementação**
• Desative notificações fora do expediente
• Configure mensagem automática
• Mantenha seus limites com consistência

**🎁 Benefícios (comprovados cientificamente):**
• 25% aumento de produtividade
• 40% redução de burnout
• 30% melhoria em relacionamentos
• Qualidade de vida significativamente melhor

**💪 Lembre-se:**
Estabelecer limites não é egoísmo. É autopreservação.
Você não consegue dar o melhor sem descansar.
Sua vida pessoal é TÃO importante quanto trabalho.

Que limite você quer estabelecer HOJE?`,
  },
}

function generateMockResponse(agentId: string, taskTitle: string, taskDescription: string): string {
  // Try to get specific mock response for this task
  const agentResponses = MOCK_RESPONSES[agentId] || MOCK_RESPONSES.analyst

  if (agentResponses[taskTitle]) {
    return agentResponses[taskTitle]
  }

  // If no specific response, generate a contextual one based on description
  return `Ótimo! Vou ajudar com: "${taskTitle}"

Descrição: ${taskDescription}

Estou analisando os melhores caminhos para isso. Aqui estão as minhas recomendações iniciais:

1. **Compreender o Contexto**
   Primeiro, precisamos entender completamente o escopo e objetivos desta tarefa.

2. **Definir Estratégia**
   Vou elaborar uma estratégia específica baseada nas melhores práticas do mercado.

3. **Executar Ação**
   Seguiremos um plano detalhado com marcos claros e métricas de sucesso.

4. **Monitorar Progresso**
   Acompanharei o desenvolvimento e ajustarei a abordagem conforme necessário.

Quer que eu detalhe alguma dessas etapas ou prefere que eu aprofunde em algum aspecto específico?`
}

export async function getAgentResponse(agent: Agent, userMessage: string): Promise<string> {
  console.log("[v0] Generating mock response for agent:", agent.id)

  // Extract task title and description from user message if available
  const lines = userMessage.split("\n")
  const taskTitle = lines[0] || userMessage.substring(0, 50)
  const taskDescription = lines.slice(1).join("\n").replace("Descrição: ", "") || ""

  try {
    const response = generateMockResponse(agent.id, taskTitle, taskDescription)

    // Simulate slight delay for realism
    await new Promise((resolve) => setTimeout(resolve, 500))

    return response
  } catch (error) {
    console.error("[v0] Error generating response:", error)
    throw error
  }
}
