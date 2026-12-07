"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { n: "01", title: "Inspect", text: "Engineers walk the building and record cracks, damp patches, exposed steel and visible distress.", img: "story-1-inspect", alt: "Engineer inspecting a cracked, damp concrete wall of a residential building" },
  { n: "02", title: "Map the damage", text: "Every defect is marked on drawings, with its size, position and likely cause.", img: "story-2-map", alt: "Diagonal wall crack marked with chalk and measured with a tape and gauge" },
  { n: "03", title: "Test", text: "Rebound hammer, UPV, cover meter and core tests measure what the eye cannot see.", img: "story-3-test", alt: "Technician running an ultrasonic pulse velocity test on a concrete column" },
  { n: "04", title: "Strengthen", text: "A repair scheme with jacketing, grouting and a priced BOQ, then a Form B certificate.", img: "story-4-strengthen", alt: "Repaired concrete column with a new micro-concrete jacket" },
];

export function AuditStory() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const steps = gsap.utils.toArray<HTMLElement>(".as-step", root);
      const shots = gsap.utils.toArray<HTMLElement>(".as-shot", root);
      gsap.set(steps, { opacity: 0.35 });
      gsap.set(steps[0], { opacity: 1 });
      gsap.set(shots.slice(1), { opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "+=2600", scrub: 0.6, pin: true, anticipatePin: 1 },
      });
      for (let i = 1; i < steps.length; i++) {
        const t = i * 1.2;
        tl.to(steps[i - 1], { opacity: 0.35, duration: 0.2 }, t)
          .to(steps[i], { opacity: 1, duration: 0.2 }, t)
          .to(shots[i], { opacity: 1, duration: 0.4 }, t);
      }
      tl.to({}, { duration: 0.8 }, steps.length * 1.2 - 0.4);

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="audit-story" ref={rootRef} aria-labelledby="story-title">
      <div className="as-grid">
        <div className="as-copy">
          <span className="kicker">How we audit</span>
          <h2 id="story-title">From a cracked wall to a certified structure.</h2>
          <ol className="as-steps">
            {STEPS.map((s) => (
              <li className="as-step" key={s.n}>
                <span>{s.n}</span>
                <div>
                  <b>{s.title}</b>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="as-art">
          <div className="as-photo">
            {STEPS.map((s) => (
              <Image key={s.img} className="as-shot" src={`/images/gen/${s.img}.webp`} alt={s.alt} fill sizes="(max-width: 900px) 100vw, 45vw" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}