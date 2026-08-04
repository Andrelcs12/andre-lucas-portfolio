import { ImageResponse } from "next/og";

export const alt = "André Lucas — Desenvolvedor Full-Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div tw="h-full w-full flex flex-col justify-between bg-[#07070a] p-16 text-white" style={{ backgroundImage: "radial-gradient(circle at 78% 22%, #5227ff 0, transparent 24%), radial-gradient(circle at 86% 78%, #075985 0, transparent 26%)" }}>
      <div tw="flex items-center text-2xl text-[#bda9ff]"><span tw="mr-4 h-3 w-3 rounded-full bg-[#a78bfa]" />PORTFOLIO / 2026</div>
      <div tw="flex flex-col"><div tw="text-[80px] font-bold tracking-tight">André Lucas</div><div tw="mt-4 text-[34px] text-[#d4d4d8]">Desenvolvedor Full-Stack</div></div>
      <div tw="flex text-[24px] text-[#a1a1aa]">TypeScript · Next.js · NestJS · PostgreSQL</div>
    </div>,
    size,
  );
}
