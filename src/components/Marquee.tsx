import { SERVICES } from "@/data/site";

export function Marquee() {
  const items = SERVICES.map((s) => s.shortTitle);
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-label="Services we offer">
      <div className="marquee-track">
        {loop.map((t, i) => (
          <span key={`${t}-${i}`} aria-hidden={i >= items.length ? true : undefined}>
            {t}
            <i aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}