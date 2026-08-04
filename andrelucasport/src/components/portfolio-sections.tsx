import { ArrowUpRight, BriefcaseBusiness, Code2, GitFork, Mail, Sparkles } from "lucide-react";
import { projects, skills } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/section-heading";

const technologies = ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Prisma", "Tailwind CSS", "Docker", "Socket.IO", "Supabase", "Vercel"];

export function TechMarquee() {
  const row = [...technologies, ...technologies];
  return <div className="overflow-hidden border-b border-white/5 py-5" aria-label="Tecnologias principais"><div className="flex w-max animate-marquee gap-3">{row.map((item, index) => <span key={`${item}-${index}`} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-400">{item}</span>)}</div></div>;
}

export function About() {
  return <section id="sobre" className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
    <SectionHeading eyebrow="01 — SOBRE" title="Engenharia guiada por contexto de produto." />
    <div className="space-y-5 text-lg leading-8 text-zinc-400"><p>Sou estudante de Ciência da Computação na UNIT, em Aracaju. Desenvolvo produtos completos: da interface e experiência de uso à API, banco de dados e integrações.</p><p>Minha prática vem de projetos acadêmicos e pessoais com problemas reais de negócio, incluindo SaaS, sistemas institucionais e aplicações em tempo real. Gosto de entender as restrições antes de decidir a arquitetura.</p><div className="grid gap-3 pt-3 sm:grid-cols-3">{[["Full-stack", "produto e plataforma"], ["SaaS", "regras de negócio"], ["Git Flow", "colaboração técnica"]].map(([title, detail]) => <div key={title} className="border-l border-violet-500/50 pl-4"><p className="font-medium text-white">{title}</p><p className="mt-1 text-sm text-zinc-500">{detail}</p></div>)}</div></div>
  </section>;
}

const experiences = [
  ["2026", "Residência de Software — UNIT / Cencosud", "Líder técnico de squad / Desenvolvedor Full-Stack", "Coordenação técnica de um simulador multiplayer corporativo com NestJS, Socket.IO, PostgreSQL, painéis administrativos e cálculo de indicadores."],
  ["2026", "Novely", "Desenvolvedor Full-Stack", "Construção de ecossistemas SaaS com multi-tenancy, RBAC, reservas, pagamentos, webhooks e organização de back-end e front-end."],
  ["2025", "Residência de Software — UNIT / SEMDE", "Desenvolvedor Full-Stack", "Desenvolvimento de uma intranet institucional com autenticação, controle de acesso, chat, Kanban, calendário, dashboards e integrações."],
];

export function Experience() {
  return <section id="experiencia" className="border-y border-white/5 bg-zinc-900/30"><div className="mx-auto max-w-6xl px-5 py-24 sm:px-8"><SectionHeading eyebrow="02 — EXPERIÊNCIA" title="Projetos que exigem coordenação, arquitetura e entrega." /><div className="mt-14 divide-y divide-white/10">{experiences.map(([year, company, role, summary]) => <article key={company} className="grid gap-4 py-8 md:grid-cols-[120px_1fr_1.3fr]"><p className="font-mono text-sm text-violet-300">{year}</p><div><h3 className="font-medium text-white">{company}</h3><p className="mt-1 text-sm text-zinc-500">{role}</p></div><p className="leading-7 text-zinc-400">{summary}</p></article>)}</div></div></section>;
}

export function Projects() {
  return <section id="projetos" className="mx-auto max-w-6xl px-5 py-24 sm:px-8"><SectionHeading eyebrow="03 — PROJETOS" title="Produtos e sistemas com desafios técnicos reais." description="Cases em evolução, priorizados pela complexidade técnica e pela contribuição para o produto." /><div className="mt-14 grid gap-5 lg:grid-cols-3">{projects.map((project, index) => <article key={project.slug} className={`group relative flex min-h-80 flex-col border border-white/10 bg-zinc-900/50 p-6 transition hover:-translate-y-1 hover:border-violet-400/40 ${index === 0 ? "lg:col-span-2 lg:min-h-96" : ""}`}><div className="mb-auto"><p className="font-mono text-xs tracking-wider text-violet-300 uppercase">{project.category}</p><h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">{project.name}</h3><p className="mt-4 max-w-xl leading-7 text-zinc-400">{project.summary}</p></div><div className="mt-8"><p className="text-sm text-zinc-300">{project.highlight}</p><div className="mt-5 flex flex-wrap gap-2">{project.stack.slice(0, 4).map((tech) => <span key={tech} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-zinc-400">{tech}</span>)}</div><a href={`/projects/${project.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition group-hover:text-violet-300">Ver case <ArrowUpRight className="size-4" /></a></div></article>)}</div></section>;
}

export function Skills() {
  return <section id="skills" className="border-y border-white/5 bg-zinc-900/30"><div className="mx-auto max-w-6xl px-5 py-24 sm:px-8"><SectionHeading eyebrow="04 — SKILLS" title="Uma stack orientada a aplicações web completas." /><div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">{skills.map(([title, content]) => <article key={title} className="bg-zinc-950 p-6"><Code2 className="size-5 text-violet-300" /><h3 className="mt-7 font-medium text-white">{title}</h3><p className="mt-3 leading-7 text-zinc-400">{content}</p></article>)}</div></div></section>;
}

export function Contact() {
  return <section id="contato" className="mx-auto max-w-6xl px-5 py-24 sm:px-8"><div className="relative overflow-hidden border border-violet-400/20 bg-violet-500/[0.07] p-8 sm:p-12"><Sparkles className="absolute top-6 right-6 size-5 text-violet-300" /><p className="font-mono text-xs tracking-[0.18em] text-violet-300 uppercase">05 — CONTATO</p><h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">Vamos conversar sobre o próximo produto.</h2><p className="mt-5 max-w-xl leading-7 text-zinc-400">Estou aberto a oportunidades em desenvolvimento Full-Stack, Back-end Node.js/NestJS e Front-end React/Next.js.</p><div className="mt-9 flex flex-wrap gap-4"><a className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200" href="mailto:andrelucastorressantos@gmail.com"><Mail className="size-4" />Enviar e-mail</a><a className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/5" href="https://github.com/Andrelcs12" target="_blank" rel="noreferrer"><GitFork className="size-4" />GitHub</a></div></div></section>;
}

export function Footer() {
  return <footer className="border-t border-white/5"><div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-7 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8"><p>© {new Date().getFullYear()} André Lucas Torres Santos</p><p className="flex items-center gap-2"><BriefcaseBusiness className="size-4" />Desenvolvedor Full-Stack</p></div></footer>;
}
