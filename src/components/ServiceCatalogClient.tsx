"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SERVICES, ServiceKey } from "@/data/site";
import { Reveal } from "./Reveal";
import { ServiceModal } from "./ServiceModal";

const SERVICE_PHOTOS = [
  { src: "gen/residential-audit.webp", pos: "center 20%" },
  { src: "gen/rebound-hammer.webp", pos: "center" },
  { src: "gen/core-cutting.webp", pos: "center" },
  { src: "gen/industrial-shed.webp", pos: "center" },
  { src: "gen/residential-society.webp", pos: "center 30%" },
  { src: "gen/hero-inspection.webp", pos: "60% center" },
];

export function ServiceCatalogClient() {
  const [activeService, setActiveService] = useState<ServiceKey | null>(null);

  return (
    <>
      <div className="service-rows">
        {SERVICES.map((service, i) => {
          const photo = SERVICE_PHOTOS[i % SERVICE_PHOTOS.length];
          return (
            <Reveal key={service.key} className="service-row-wrap">
              <article className="service-detail-card" id={`service-${service.key}`}>
                <div className="service-photo">
                  <Image src={`/images/${photo.src}`} alt="" fill sizes="(max-width: 900px) 100vw, 32vw" style={{ objectPosition: photo.pos }} />
                </div>
                <div className="service-copy">
                  <div className="t-head">
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="t-code">{service.code}</span>
                  </div>
                  <h2>{service.title}</h2>
                  <p className="t-desc-short">{service.shortDesc}</p>
                  <div className="service-lists">
                    <div>
                      <small>What is included</small>
                      <ul className="t-points">
                        {service.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <small>{service.standardTitle}</small>
                      <p>{service.standardText}</p>
                    </div>
                  </div>
                  <div className="service-card-actions">
                    <Link className="b sm" href={`/contact?service=${encodeURIComponent(service.key)}`}>
                      Get a quote
                    </Link>
                    <button type="button" className="service-inline-btn" onClick={() => setActiveService(service.key)}>
                      View service details <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <ServiceModal serviceKey={activeService} onClose={() => setActiveService(null)} />
    </>
  );
}