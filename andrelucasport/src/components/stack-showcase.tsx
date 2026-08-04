'use client';

import { motion, useReducedMotion } from "framer-motion";
import { SiDocker, SiNestjs, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPrisma, SiReact, SiSocketdotio, SiSupabase, SiTailwindcss, SiTypescript, SiVercel } from "react-icons/si";

const stack = [["TypeScript", SiTypescript], ["React", SiReact], ["Next.js", SiNextdotjs], ["Node.js", SiNodedotjs], ["NestJS", SiNestjs], ["PostgreSQL", SiPostgresql], ["Prisma", SiPrisma], ["Tailwind", SiTailwindcss], ["Docker", SiDocker], ["Socket.IO", SiSocketdotio], ["Supabase", SiSupabase], ["Vercel", SiVercel]] as const;

export function StackShowcase() {
 const reduce = useReducedMotion();
 return <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8"><p className="mb-5 font-mono text-xs tracking-[0.2em] text-zinc-500 uppercase">Ferramentas do dia a dia</p><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{stack.map(([name, Icon], i) => <motion.div key={name} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.04 }} whileHover={reduce ? undefined : { y: -6, scale: 1.02 }} className="flex min-h-36 flex-col justify-between border border-white/10 bg-black p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"><Icon className="size-10 text-white" /><span className="text-sm font-medium text-zinc-300">{name}</span></motion.div>)}</div></section>;
}
