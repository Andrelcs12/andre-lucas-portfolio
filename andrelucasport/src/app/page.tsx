import { About, Contact, Experience, Footer, Projects, Skills, TechMarquee } from "@/components/portfolio-sections";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return <><SiteHeader /><main><Hero /><TechMarquee /><About /><Experience /><Projects /><Skills /><Contact /></main><Footer /></>;
}
