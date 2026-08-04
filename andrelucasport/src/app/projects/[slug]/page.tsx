import { notFound } from "next/navigation";
import { ArrowLeft, GitFork } from "lucide-react";
import { projects } from "@/lib/portfolio-data";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <main className="min-h-screen bg-zinc-950 text-white"><header className="border-b border-white/10"><div className="mx-auto flex h-16 max-w-5xl items-center px-5 sm:px-8"><a href="/#projetos" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"><ArrowLeft className="size-4" />Voltar aos projetos</a></div></header><article className="mx-auto max-w-5xl px-5 py-20 sm:px-8"><p className="font-mono text-xs tracking-[0.18em] text-violet-300 uppercase">{project.category}</p><h1 className="mt-5 text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">{project.name}</h1><p className="mt-8 max-w-3xl text-xl leading-8 text-zinc-300">{project.summary}</p><div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2"><div className="bg-zinc-950 p-6"><h2 className="font-medium text-white">Minha responsabilidade</h2><p className="mt-3 leading-7 text-zinc-400">{project.role}</p></div><div className="bg-zinc-950 p-6"><h2 className="font-medium text-white">Destaque técnico</h2><p className="mt-3 leading-7 text-zinc-400">{project.highlight}</p></div><div className="bg-zinc-950 p-6 sm:col-span-2"><h2 className="font-medium text-white">Arquitetura</h2><p className="mt-3 font-mono text-sm leading-7 text-violet-200">{project.architecture}</p></div></div><section className="mt-14"><h2 className="text-2xl font-semibold">Stack</h2><div className="mt-5 flex flex-wrap gap-3">{project.stack.map((tech) => <span key={tech} className="rounded-md border border-white/10 px-3 py-2 font-mono text-sm text-zinc-300">{tech}</span>)}</div></section><a href="https://github.com/Andrelcs12" target="_blank" rel="noreferrer" className="mt-14 inline-flex items-center gap-2 text-sm text-violet-300 hover:text-violet-200"><GitFork className="size-4" />Ver perfil no GitHub</a></article></main>;
}
