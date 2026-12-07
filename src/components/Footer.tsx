import Link from "next/link";
import { SITE } from "@/data/site";
import { FooterWordmark } from "./FooterWordmark";

export function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <Link className="brand footer-brand" href="/" aria-label="Venture home">
          <span className="brand-word">Venture</span>
        </Link>
        <div className="footer-contact">
          <div>
            <small>Call</small>
            <a href={SITE.phonePrimaryHref}>{SITE.phonePrimaryDisplay}</a>
          </div>
          <div>
            <small>Email</small>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div>
            <small>Service area</small>
            <span>Pune, Maharashtra</span>
          </div>
        </div>
        <div className="footer-grid">
          <div>
            <small>Explore</small>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/projects">Projects</Link>
          </div>
          <div>
            <small>Practice</small>
            <Link href="/about">About us</Link>
            <Link href="/contact">Contact</Link>
            <a href={SITE.sampleReportUrl} download>Sample report</a>
          </div>
          <div>
            <small>Message us</small>
            <a href={`https://wa.me/${SITE.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              WhatsApp {SITE.phoneSecondaryDisplay}
            </a>
            <a href={SITE.phoneSecondaryHref}>Call {SITE.phoneSecondaryDisplay}</a>
          </div>
          <div>
            <small>Visit</small>
            <span>{SITE.addressFull}</span>
            <span>{SITE.hours}</span>
          </div>
        </div>
        <FooterWordmark />
        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {SITE.name}
          </span>
          <span>{SITE.subtitle}</span>
        </div>
      </div>
    </footer>
  );
}