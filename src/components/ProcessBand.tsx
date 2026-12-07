import { PROCESS_STEPS } from "@/data/site";

export function ProcessBand() {
  return (
    <section className="band-dark process" aria-labelledby="process-title">
      <div className="band-split band-split-list">
        <div>
          <span className="kicker">Our process</span>
          <h2 id="process-title">Simple process. Clear results.</h2>
          <p>From the first call to the final certificate, this is how we work.</p>
        </div>
        <ol className="step-list">
          {PROCESS_STEPS.map((step) => (
            <li key={step.step}>
              <span>{step.step}</span>
              <b>{step.title}</b>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}