import { About, Contact, Experience, Footer, Projects, Skills, TechMarquee } from "@/components/portfolio-sections";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";
import { StackShowcase } from "@/components/stack-showcase";

export default function Home() {
  return <><SiteHeader /><main><Hero /><TechMarquee /><StackShowcase /><About /><Experience /><Projects /><Skills /><Contact /></main><Footer /></>;
}
