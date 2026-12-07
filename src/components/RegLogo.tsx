import Image from "next/image";

export const REG_LOGOS = {
  IEI: { src: "/logos/iei.svg", name: "The Institution of Engineers (India)" },
  PMC: { src: "/logos/pmc.png", name: "Pune Municipal Corporation" },
  PCMC: { src: "/logos/pcmc.jpg", name: "Pimpri Chinchwad Municipal Corporation" },
  PWD: { src: "/logos/pwd.png", name: "Public Works Department, Maharashtra" },
} as const;

export type RegLogoKey = keyof typeof REG_LOGOS;

export function RegLogo({ code, size = 44 }: { code: RegLogoKey; size?: number }) {
  const l = REG_LOGOS[code];
  return (
    <span className="reg-logo" style={{ width: size, height: size }}>
      <Image src={l.src} alt={`${l.name} logo`} width={size} height={size} unoptimized />
    </span>
  );
}