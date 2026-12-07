import { CtaButtons } from "./CtaButtons";

export function ConsultationCta({
  eyebrow = "Start your project",
  title = "A better structure starts here.",
  description = "Tell us what you have in mind. We will help you understand the right scope, testing and next steps for your building.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="consultation">
      <div className="band-inner">
        <div>
          <span className="kicker">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <div className="consultation-actions">
          <p>{description}</p>
          <CtaButtons variant="light" />
        </div>
      </div>
    </section>
  );
}