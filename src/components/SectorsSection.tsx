'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SECTORS } from '@/data/site';

export function SectorsSection({ alt = false }: { alt?: boolean }) {
  const [openKey, setOpenKey] = useState<string | null>(SECTORS[0].key);

  return (
    <section className={`sc sectors ${alt ? 'alt' : ''}`.trim()} id="sectors">
      <div className="sectors-grid">
        <div className="sectors-intro">
          <span className="kicker">Industries &amp; property types</span>
          <h2>Sectors we serve.</h2>
          <p>
            From homes to hospitals, we help keep every type of building safe, strong and long-lasting. Click a sector to read more.
          </p>
          <p className="sectors-closing">
            Whatever the building, our approach is the same: inspect carefully, explain clearly, and recommend practical solutions.
          </p>
        </div>

        <div className="sectors-list">
          {SECTORS.map((sector) => {
            const isOpen = openKey === sector.key;
            return (
              <div key={sector.key} className={`sector-item ${isOpen ? 'is-open' : ''}`.trim()}>
                <button
                  type="button"
                  className="sector-trigger"
                  id={`sector-trigger-${sector.key}`}
                  aria-expanded={isOpen}
                  aria-controls={`sector-panel-${sector.key}`}
                  onClick={() => setOpenKey(isOpen ? null : sector.key)}
                >
                  <span className="sector-trigger-text">
                    <h3>{sector.title}</h3>
                    <span>{sector.subtitle}</span>
                  </span>
                  <span className="sector-toggle-icon" aria-hidden="true" />
                </button>

                {isOpen && (
                  <div className="sector-body" id={`sector-panel-${sector.key}`} role="region" aria-labelledby={`sector-trigger-${sector.key}`}>
                    <p>{sector.description}</p>
                    <ul>
                      {sector.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="sector-benefit">
                      <strong>Benefit:</strong> {sector.benefit}
                    </p>
                    <Link className="b sm" href={`/contact?sector=${encodeURIComponent(sector.title)}`}>
                      Request a consultation
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}