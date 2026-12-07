"use client";

import { useState } from "react";
import { FAQS } from "@/data/site";

export function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="sc faq" id="faq">
      <div className="w-narrow">
        <div className="sc-header centered">
          <span className="kicker">Common questions</span>
          <h2>A few helpful answers.</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={faq.question}
                className={`faq-item ${isOpen ? "active" : ""}`.trim()}
              >
                <button
                  type="button"
                  className="faq-q"
                  id={`faq-question-${idx}`}
                  aria-controls={`faq-answer-${idx}`}
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(isOpen ? null : idx)}
                >
                  <span>{faq.question}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
                <div className="faq-a" id={`faq-answer-${idx}`} role="region" aria-labelledby={`faq-question-${idx}`} hidden={!isOpen}>{faq.answer}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
