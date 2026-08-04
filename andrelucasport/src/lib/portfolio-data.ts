export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
  highlight: string;
  architecture: string;
  role: string;
};

export const projects: Project[] = [
  {
    slug: "novely-arenas",
    name: "Novely Arenas",
    category: "SaaS · Gestão esportiva",
    summary: "Plataforma para organizar operações de arenas, reservas, clientes, equipe e rotinas financeiras.",
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Asaas"],
    highlight: "Multi-tenancy, RBAC, reservas e integrações por webhooks.",
    architecture: "Next.js → API NestJS/Fastify → Prisma → PostgreSQL → Asaas",
    role: "Desenvolvedor Full-Stack",
  },
  {
    slug: "simulador-corporativo",
    name: "Simulador corporativo",
    category: "Tempo real · Residência UNIT/Cencosud",
    summary: "Simulador multiplayer com sessões, rodadas e indicadores para uma dinâmica corporativa.",
    stack: ["Next.js", "NestJS", "Socket.IO", "PostgreSQL"],
    highlight: "Sincronização de estado em tempo real e motor de cálculo de KPIs.",
    architecture: "Next.js → NestJS + Socket.IO → PostgreSQL",
    role: "Líder técnico de squad / Desenvolvedor Full-Stack",
  },
  {
    slug: "intranet-semde",
    name: "Intranet SEMDE",
    category: "Sistema institucional · Residência UNIT",
    summary: "Ambiente interno com áreas administrativas e de colaboradores, comunicação e organização de demandas.",
    stack: ["React", "Firebase", "TypeScript", "Kanban"],
    highlight: "Autenticação, controle de acesso, chat em tempo real e dashboards.",
    architecture: "React → Firebase Auth/Firestore → integrações externas",
    role: "Desenvolvedor Full-Stack",
  },
];

export const skills = [
  ["Front-end", "React, Next.js, TypeScript, JavaScript, Tailwind CSS, shadcn/ui e interfaces responsivas."],
  ["Back-end", "Node.js, NestJS, Fastify, APIs REST, Socket.IO, autenticação, RBAC e webhooks."],
  ["Dados", "PostgreSQL, Prisma ORM, modelagem relacional, migrations, consultas e transações."],
  ["Infraestrutura", "Git, GitHub, Git Flow, Docker, Vercel, Render, Supabase e Firebase."],
];
