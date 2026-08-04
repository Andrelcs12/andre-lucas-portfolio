'use client';
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function ScrollReveal({ children }: { children: ReactNode }) {
  const element = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => { if (!element.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const context = gsap.context(() => gsap.from("[data-reveal]", { opacity: 0, y: 34, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: element.current, start: "top 82%", once: true } }), element); return () => context.revert(); }, []);
  return <div ref={element}>{children}</div>;
}
