import { AUTHORITIES } from '@/data/site';
import { RegLogo, REG_LOGOS, type RegLogoKey } from './RegLogo';

export function AuthoritiesSection({ alt = false }: { alt?: boolean }) {
  return (
    <section className={`sc reg-section ${alt ? 'alt' : ''}`.trim()}>
      <div className="sec-head">
        <div>
          <span className="kicker">Registrations &amp; membership</span>
          <h2 className="reg-heading">Registered with the authorities.</h2>
        </div>
        <p>Chartered Engineer (Member of IEI), registered with PMC and PCMC, and approved by Maharashtra PWD.</p>
      </div>
      <div className="reg-grid">
        {AUTHORITIES.map((auth) => (
          <div className="reg-card" key={auth.code}>
            {auth.code in REG_LOGOS ? (
              <RegLogo code={auth.code as RegLogoKey} size={64} />
            ) : (
              <div className="reg-icon">{auth.code}</div>
            )}
            <b>{auth.name}</b>
            <span>{auth.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
}