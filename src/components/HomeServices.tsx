"use client";

import Link from "next/link";
import { useState } from "react";
import { SERVICES, ServiceKey } from "@/data/site";
import { Reveal } from "./Reveal";
import { ServiceModal } from "./ServiceModal";

export function HomeServices() {
  const [active, setActive] = useState<ServiceKey | null>(null);
  const top = SERVICES.filter((s) => s.featured).slice(0, 4);
  return (
    <>
      <div className="top-services">
        {top.map((s, i) => (
          <Reveal key={s.key} delayMs={i * 80}>
            <button type="button" className="top-card" onClick={() => setActive(s.key)} data-cursor="Open">
              <span className="top-num">{s.number.replace("SERVICE ", "")}</span>
              <h3>{s.shortTitle}</h3>
              <p>{s.shortDesc}</p>
              <ul>
                {s.points.slice(0, 3).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <span className="svc-link">View details</span>
            </button>
          </Reveal>
        ))}
      </div>
      <div className="top-services-foot">
        <Link className="b o" href="/services">See all 8 services</Link>
      </div>
      <ServiceModal serviceKey={active} onClose={() => setActive(null)} />
    </>
  );
}