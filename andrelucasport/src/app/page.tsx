import { About, Contact, Experience, Footer, Projects, Skills, TechMarquee } from "@/components/portfolio-sections";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { StackShowcase } from "@/components/stack-showcase";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ProjectMediaBoard } from "@/components/project-media-board";

export default function Home() {
  return <><SiteHeader /><main><Hero /><TechMarquee /><StackShowcase /><ScrollReveal><About /><Experience /><Projects /><ProjectMediaBoard /><Skills /><Contact /></ScrollReveal></main><Footer /></>;
}
