import Link from "next/link";
import { SITE } from "@/data/site";

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const ChatIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.3L3 20l1.3-5.4A8.5 8.5 0 1 1 21 11.5z" />
  </svg>
);

/* Big Call / WhatsApp / Get a Quote buttons, used on every page. */
export function CtaButtons({
  quoteHref = "/contact",
  variant = "dark",
  className = "",
}: {
  quoteHref?: string;
  variant?: "dark" | "light";
  className?: string;
}) {
  const wa = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent("Hello Venture Civil Services, I would like to discuss my project.")}`;
  return (
    <div className={`cta-buttons cta-${variant} ${className}`.trim()}>
      <a className="b cta-call" href={SITE.phonePrimaryHref}>
        <PhoneIcon /> Call {SITE.phonePrimaryDisplay}
      </a>
      <a className="b wa-btn" href={wa} target="_blank" rel="noopener noreferrer">
        <ChatIcon /> WhatsApp {SITE.phoneSecondaryDisplay}
      </a>
      <Link className="b cta-quote" href={quoteHref}>
        Get a quote
      </Link>
    </div>
  );
}