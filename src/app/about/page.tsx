import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { CtaButtons } from '@/components/CtaButtons';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { AuthoritiesSection } from '@/components/AuthoritiesSection';
import { ConsultationCta } from '@/components/ConsultationCta';
import { RegLogo, type RegLogoKey } from '@/components/RegLogo';
import { ABOUT_PILLARS, ENGINEER_PROFILE, STATS } from '@/data/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Venture Civil and Consultancy Services, our Chartered Engineer (Member of IEI) & PMC/PCMC Registered Engineer credentials, and how we work across Pune.',
};

function logosFor(cred: string): RegLogoKey[] {
  if (/IEI/.test(cred)) return ['IEI'];
  if (/PMC/.test(cred)) return ['PMC', 'PCMC'];
  if (/PWD/.test(cred)) return ['PWD'];
  return [];
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Venture"
        title="Higher standards, top to bottom."
        text="A Pune structural engineering practice focused on clear evidence, honest advice and work that belongs on the site."
        image="/images/gen/industrial-shed.webp"
        position="center 40%"
      >
        <CtaButtons variant="light" />
      </PageHero>

      <main>
        <section className="sc">
          <div className="sec-head">
            <div>
              <span className="kicker">Full-service structural practice</span>
              <h2>One company for the complete structural job.</h2>
            </div>
            <p>
              Venture works across the full building lifecycle: auditing existing buildings, testing materials, designing RCC, PEB, architectural and electrical layouts, and guiding repairs.
            </p>
          </div>
          <Reveal className="feature-panel">
            <div className="feature-photo">
              <Image src="/images/gen/residential-society.webp" alt="Residential facade reviewed during a structural audit" fill sizes="(max-width: 900px) 100vw, 55vw" />
            </div>
            <div className="feature-stats">
              <span className="kicker">Built for the full project</span>
              <p>Our reports bring site observations, test readings and clear BOQ estimates together in simple language.</p>
              <div className="stat-tiles dark">
                {STATS.map((s) => (
                  <div className="stat-tile" key={s.label}>
                    <strong>
                      <AnimatedCounter value={s.value} decimals={s.decimals} suffix={s.suffix} fallback={s.fallback} />
                    </strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        <section className="band-dark process" aria-labelledby="approach-title">
          <div className="band-split band-split-list">
            <div>
              <span className="kicker">Our approach</span>
              <h2 id="approach-title">More than a survey. A plan you can act on.</h2>
              <p>We focus on dependable findings, clear communication and recommendations that work in the field.</p>
            </div>
            <ol className="step-list">
              {ABOUT_PILLARS.map((pillar) => (
                <li key={pillar.num}>
                  <span>{pillar.num}</span>
                  <b>{pillar.title}</b>
                  <p>{pillar.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sc">
          <div className="split">
            <Reveal className="split-photo">
              <Image src="/images/gen/commercial-hospital.webp" alt="Commercial building under structural review" fill sizes="(max-width: 900px) 100vw, 40vw" />
            </Reveal>
            <div className="split-copy">
              <span className="kicker">Engineer profile &amp; registrations</span>
              <h2>{ENGINEER_PROFILE.title}</h2>
              <p>{ENGINEER_PROFILE.summary}</p>
              <ul className="check-list">
                {ENGINEER_PROFILE.credentials.map((cred) => (
                  <li key={cred} className="cred-item">
                    <span>{cred}</span>
                    <span className="cred-logos">
                      {logosFor(cred).map((k) => (
                        <RegLogo key={k} code={k} size={36} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
              <Link className="b" href="/services">Explore our services</Link>
            </div>
          </div>
        </section>

        <AuthoritiesSection />
        <ConsultationCta
          eyebrow="Talk with our team"
          title="Have a structure or project to discuss?"
          description="Tell us what you are working on and we will help you find the right next step."
        />
      </main>
    </>
  );
}