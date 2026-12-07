"use client";

import Image from "next/image";
import { useState } from "react";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <section className="sc ba" aria-labelledby="ba-title">
      <div className="sec-head">
        <div>
          <span className="kicker">Retrofit, side by side</span>
          <h2 id="ba-title">From distress to dependable.</h2>
        </div>
        <p>Drag the handle. Left shows an ageing apartment block with cracks, spalled concrete and exposed rusted steel. Right shows the same building after jacketing, crack sealing and repainting. Illustrative image.</p>
      </div>
      <div className="ba-frame" style={{ ["--pos" as string]: `${pos}%` }}>
        <div className="ba-layer ba-after">
          <Image src="/images/gen/ba-after.webp" alt="Apartment block after repair: jacketed columns, sealed cracks and fresh paint" fill sizes="(max-width: 900px) 100vw, 1100px" style={{ objectPosition: "center 40%" }} />
          <span className="ba-tag ba-tag-r">After<span className="ba-tag-x">: jacketed and sealed</span></span>
        </div>
        <div className="ba-layer ba-before">
          <Image src="/images/gen/ba-before.webp" alt="Ageing apartment block with cracks, spalled concrete and exposed rusted reinforcement" fill sizes="(max-width: 900px) 100vw, 1100px" style={{ objectPosition: "center 40%" }} />
          <span className="ba-tag ba-tag-l">Before<span className="ba-tag-x">: cracks and spalling</span></span>
        </div>
        <div className="ba-handle" aria-hidden="true"><span /></div>
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare before and after"
        />
      </div>
    </section>
  );
}