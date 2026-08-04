'use client';

import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowDownRight, GitFork, MapPin } from "lucide-react";
import Aurora from "@/components/Aurora";
import { AnimatedBackground } from "@/components/animated-background";
import { Button } from "@/components/ui/button";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  useLayoutEffect(() => {
    if (reduceMotion || !root.current) return;
    const context = gsap.context(() => gsap.from("[data-hero-item]", { y: 20, autoAlpha: 0, stagger: 0.1, duration: 0.7, ease: "power3.out" }), root);
    return () => context.revert();
  }, [reduceMotion]);
  return (
    <section ref={root} id="inicio" className="relative isolate overflow-hidden border-b border-white/5">
      <div className="pointer-events-none absolute inset-0 -z-10 hidden opacity-45 sm:block"><Aurora colorStops={["#09090b", "#6d28d9", "#18181b"]} amplitude={0.75} blend={0.45} speed={0.5} /></div><AnimatedBackground />
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl items-center px-5 py-24 sm:px-8">
        <div className="max-w-4xl">
          <motion.div data-hero-item initial={reduceMotion ? false : { opacity: 0 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-sm text-violet-200"><span className="size-2 rounded-full bg-emerald-400" />Disponível para oportunidades</motion.div>
          <p data-hero-item className="mb-5 font-mono text-sm text-zinc-400">Olá, eu sou</p>
          <h1 data-hero-item className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl">André Lucas <span className="text-zinc-500">Torres Santos.</span></h1>
          <p data-hero-item className="mt-7 max-w-2xl text-xl leading-8 text-zinc-300 sm:text-2xl">Desenvolvedor Full-Stack que constrói produtos web e ecossistemas SaaS com <span className="text-white">TypeScript, Next.js, NestJS e PostgreSQL.</span></p>
          <p data-hero-item className="mt-5 max-w-xl leading-7 text-zinc-400">Experiência prática com aplicações em tempo real, multi-tenancy, RBAC, pagamentos, APIs e regras de negócio.</p>
          <div data-hero-item className="mt-9 flex flex-wrap gap-3">
            <Button render={<a href="#projetos" />} size="lg">Ver projetos <ArrowDownRight /></Button>
            <Button render={<a href="https://github.com/Andrelcs12" target="_blank" rel="noreferrer" />} variant="outline" size="lg" className="border-white/15 bg-black/20 text-white hover:bg-white/10"><GitFork /> GitHub</Button>
          </div>
          <div data-hero-item className="mt-10 flex items-center gap-2 text-sm text-zinc-400"><MapPin className="size-4 text-violet-300" />Aracaju, Sergipe · Aberto a trabalho remoto</div>
        </div>
      </div>
    </section>
  );
}
