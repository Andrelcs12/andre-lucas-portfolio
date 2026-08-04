'use client';

import { GitFork, Menu, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";

const links = ["Início", "Sobre", "Experiência", "Projetos", "Skills", "Contato"];
const anchor = (label: string) => `#${label.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase()}`;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Navegação principal">
        <a href="#inicio" className="font-mono text-sm font-semibold text-white">AL<span className="text-violet-400">.</span></a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => <a key={link} href={anchor(link)} className="text-sm text-zinc-400 transition hover:text-white">{link}</a>)}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button render={<a href="https://github.com/Andrelcs12" target="_blank" rel="noreferrer" />} variant="ghost" size="icon" aria-label="Abrir GitHub"><GitFork /></Button>
          <Button render={<a href="#contato" />} size="sm"><Send /> Conversar</Button>
        </div>
        <Sheet>
          <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menu" />}><Menu /></SheetTrigger>
          <SheetContent side="right" className="border-white/10 bg-zinc-950 p-6 text-white">
            <SheetTitle className="font-mono text-white">AL<span className="text-violet-400">.</span></SheetTitle>
            <div className="mt-10 flex flex-col gap-5">
              {links.map((link) => <SheetClose key={link} render={<a href={anchor(link)} className="text-lg text-zinc-300 hover:text-white" />}>{link}</SheetClose>)}
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
