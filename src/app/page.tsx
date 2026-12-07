import Image from "next/image";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { AuditStory } from "@/components/AuditStory";
import { ConsultationCta } from "@/components/ConsultationCta";
import { CtaButtons } from "@/components/CtaButtons";
import { HeroParallax } from "@/components/HeroParallax";
import { HomeServices } from "@/components/HomeServices";
import { Marquee } from "@/components/Marquee";
import { RegLogo } from "@/components/RegLogo";
import { Reveal } from "@/components/Reveal";
import { SectorsSection } from "@/components/SectorsSection";
import { SplitWords } from "@/components/SplitWords";
import { STATS } from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <HeroParallax>
          <Image
            src="/images/gen/hero-inspection.webp"
            alt="Structural engineer inspecting a concrete building frame in Pune"
            fill
            priority
            sizes="100vw"
          />
        </HeroParallax>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-inner">
          <span className="kicker">Structural audit, testing and design in Pune</span>
          <h1 id="hero-title" aria-label="Built on insight. Designed to endure.">
            <span className="h1-line" aria-hidden="true"><SplitWords text="Built on insight." start={0.3} /></span>
            <span className="h1-line" aria-hidden="true"><SplitWords text="Designed to endure." start={0.65} /></span>
          </h1>
          <p>
            We inspect your building, test it, and tell you clearly how safe it is and what repair is needed.
          </p>
          <CtaButtons variant="light" />
        </div>
      </section>

      <section className="reg-strip" aria-label="Registrations">
        <div className="reg-strip-in">
          <strong className="reg-strip-title">Registered &amp; approved</strong>
          <ul className="reg-strip-grid">
            <li><RegLogo code="IEI" size={50} /><div><b>IEI</b><small>Chartered Engineer</small></div></li>
            <li><RegLogo code="PMC" size={50} /><div><b>PMC</b><small>Registered engineer</small></div></li>
            <li><RegLogo code="PCMC" size={50} /><div><b>PCMC</b><small>Registered engineer</small></div></li>
            <li><RegLogo code="PWD" size={50} /><div><b>PWD</b><small>Approved</small></div></li>
          </ul>
        </div>
      </section>
      <Marquee />

      <section className="sc" id="trust">
        <div className="sec-center">
          <span className="kicker">Who we are</span>
          <h2>Clear answers about the safety of your building.</h2>
          <p>Venture Civil &amp; Consultancy Services is a structural engineering practice in Pune. We audit, test, design and repair, and explain every finding in simple words.</p>
        </div>
        <Reveal className="trust-row">
          <div className="trust-photo">
            <Image src="/images/gen/residential-society.webp" alt="Residential society building in Pune with balconies" fill sizes="(max-width: 900px) 100vw, 26vw" />
          </div>
          <div className="stat-tiles">
            {STATS.map((s) => (
              <div className="stat-tile" key={s.label}>
                <strong>
                  <AnimatedCounter value={s.value} decimals={s.decimals} suffix={s.suffix} fallback={s.fallback} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="trust-photo">
            <Image src="/images/gen/rebound-hammer.webp" alt="Engineer testing concrete strength with a rebound hammer" fill sizes="(max-width: 900px) 100vw, 26vw" />
          </div>
        </Reveal>
      </section>

      <section className="sc" id="services" aria-labelledby="services-title">
        <div className="sec-head">
          <div>
            <span className="kicker">Top services</span>
            <h2 id="services-title">What we do best.</h2>
          </div>
          <p>Open any card to read the full details. All 8 services are on the Services page.</p>
        </div>
        <HomeServices />
      </section>

      <AuditStory />
      <SectorsSection />
      <ConsultationCta />
    </main>
  );
}