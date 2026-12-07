import Image from "next/image";
import { SplitWords } from "./SplitWords";

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  position = "center",
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  image: string;
  position?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-hero">
      <Image src={image} alt="" fill priority sizes="100vw" style={{ objectPosition: position }} />
      <div className="page-hero-shade" aria-hidden="true" />
      <div className="page-hero-inner">
        <span className="kicker">{eyebrow}</span>
        <h1>{typeof title === "string" ? <SplitWords text={title} start={0.2} /> : title}</h1>
        {text && <p>{text}</p>}
        {children}
      </div>
    </header>
  );
}