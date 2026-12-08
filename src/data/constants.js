export const TABS = [
  { id: "all", label: "All analyses" },
  { id: "resume-review", label: "Resume review" },
  { id: "strengths-weaknesses", label: "Strengths & weaknesses" },
  { id: "interview-preparation", label: "Interview preparation" },
];
export const STATUS_LIST_COLOR = [
  { id: "pending", color: "blue", text: "Analyzing…" },
  { id: "done", color: "green", text: "Ready" },
  { id: "error", color: "red", text: "Failed" },
];

export const EXAMPLE_RESUME = `RICARDO MENDES
Programador Full-Stack
Porto, Portugal | ricardo.mendes.dev@example.com | +351 913 000 505
github.com/ricardomendes-dev | linkedin.com/in/ricardomendes-dev

----------------------------------------------------------------------
PERFIL
----------------------------------------------------------------------
Programador full-stack com 3 anos de experiência no desenvolvimento de
aplicações web com React, TypeScript e Node.js. Focado em código limpo,
boa experiência de utilizador e entregas frequentes. Habituado a
trabalhar em equipas ágeis e a colaborar de perto com design e produto.

----------------------------------------------------------------------
COMPETÊNCIAS
----------------------------------------------------------------------
Linguagens:   JavaScript, TypeScript, SQL, HTML5, CSS3
Frontend:     React, Next.js, Tailwind CSS, React Query, Redux Toolkit
Backend:      Node.js, Express, NestJS, Prisma, REST, GraphQL
Bases dados:  PostgreSQL, MongoDB, Redis
Ferramentas:  Git, Docker, GitHub Actions, AWS (S3, EC2), Jest, Cypress
Metodologias: Scrum, Kanban, TDD, Code Review

----------------------------------------------------------------------
EXPERIÊNCIA PROFISSIONAL
----------------------------------------------------------------------
Programador Full-Stack | Viagem+ (plataforma de turismo), Porto
Set 2024 - Presente
- Desenvolvi o novo sistema de reservas em Next.js e NestJS, utilizado
  por mais de 15 mil clientes por mês.
- Reduzi o tempo de carregamento da página de pesquisa em 50% com
  cache em Redis e otimização de consultas em PostgreSQL.
- Implementei testes end-to-end com Cypress, diminuindo em 35% os
  erros reportados após cada lançamento.
- Participei na contratação e integração de 2 novos programadores.

Programador Frontend | Codeworks Lda., Braga
Jan 2023 - Ago 2024
- Construí dashboards em React e TypeScript para clientes nas áreas
  da saúde e do retalho.
- Criei uma biblioteca de componentes reutilizáveis em Storybook,
  adotada em 4 projetos internos.
- Melhorei a acessibilidade (WCAG 2.1) das aplicações principais,
  subindo a pontuação Lighthouse de 68 para 94.

Estágio em Desenvolvimento Web | StartLab, Porto
Mar 2022 - Dez 2022
- Desenvolvi funcionalidades para uma API REST em Node.js e Express.
- Escrevi testes unitários com Jest e documentação técnica da API.

----------------------------------------------------------------------
PROJETOS
----------------------------------------------------------------------
GestorFinanças - React, Node.js, PostgreSQL
- Aplicação de gestão de despesas pessoais com gráficos e alertas
  de orçamento. Mais de 1.000 utilizadores ativos.

----------------------------------------------------------------------
FORMAÇÃO ACADÉMICA
----------------------------------------------------------------------
Licenciatura em Engenharia Informática | Universidade do Porto
2018 - 2022

----------------------------------------------------------------------
CERTIFICAÇÕES
----------------------------------------------------------------------
AWS Certified Cloud Practitioner (2025)

----------------------------------------------------------------------
IDIOMAS
----------------------------------------------------------------------
Português (Nativo), Inglês (C1), Francês (A2)`;
