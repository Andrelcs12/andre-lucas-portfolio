import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andrelucasport.vercel.app"),
  title: {
    default: "André Lucas | Desenvolvedor Full-Stack",
    template: "%s | André Lucas",
  },
  description:
    "Portfólio de André Lucas Torres Santos, desenvolvedor Full-Stack especializado em TypeScript, Next.js, NestJS e PostgreSQL.",
  keywords: ["André Lucas", "Desenvolvedor Full-Stack", "Next.js", "NestJS", "TypeScript", "PostgreSQL", "React"],
  authors: [{ name: "André Lucas Torres Santos" }],
  openGraph: { type: "website", locale: "pt_BR", url: "/", title: "André Lucas | Desenvolvedor Full-Stack", description: "Produtos web e ecossistemas SaaS com TypeScript, Next.js, NestJS e PostgreSQL.", siteName: "André Lucas" },
  twitter: { card: "summary_large_image", title: "André Lucas | Desenvolvedor Full-Stack", description: "Produtos web e ecossistemas SaaS com TypeScript, Next.js, NestJS e PostgreSQL." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><ThemeProvider attribute="class" defaultTheme="dark" enableSystem>{children}</ThemeProvider></body>
    </html>
  );
}
