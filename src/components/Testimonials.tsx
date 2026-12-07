import { TESTIMONIALS } from "@/data/site";

export function Testimonials() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="sc testimonials" aria-labelledby="reviews-title">
      <div className="sec-head">
        <div>
          <span className="kicker">Client reviews</span>
          <h2 id="reviews-title">What our clients say.</h2>
        </div>
        <p>Feedback from housing societies, industrial teams and builders who trusted Venture with their structures.</p>
      </div>
      <div className="ticker">
        <div className="ticker-track">
          {items.map((t, i) => (
            <figure className="review" key={`${t.initials}-${i}`} aria-hidden={i >= TESTIMONIALS.length ? true : undefined}>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption>
                <b>{t.name}</b>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}