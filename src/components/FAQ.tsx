'use client';
import { useState } from 'react';

const faqData = [
  {
    q: 'Which AI model ranks #1 on the LLM Leaderboard?',
    a: 'Based on our quality index scoring, the top-ranked model changes as providers release updates. Currently, reasoning-focused models from OpenAI and DeepSeek score the highest on overall intelligence benchmarks.',
  },
  {
    q: 'Which AI model has the fastest output speed?',
    a: 'Lightweight models like Llama 3.1 8B and Gemini 2.0 Flash typically achieve the highest tokens-per-second rates, often exceeding 150-200 t/s depending on the API provider.',
  },
  {
    q: 'Which AI model is the most affordable?',
    a: 'Open-source models served through competitive providers offer the best price-per-token. Models like Gemini 1.5 Flash and DeepSeek-V3 provide excellent quality-to-price ratios.',
  },
  {
    q: 'Which is the best open-weights model on the leaderboard?',
    a: 'DeepSeek-R1 currently leads among open-weights models by quality score, followed closely by Llama 3.1 405B and DeepSeek-V3.',
  },
  {
    q: 'How do I filter models on the leaderboard?',
    a: 'Use the provider filter tabs above the leaderboard table to narrow results by provider. You can also sort any column by clicking its header.',
  },
  {
    q: 'Where can I see more detailed metrics for a model?',
    a: 'Click on any model name in the leaderboard to visit its dedicated page with detailed benchmark results, pricing breakdowns, and speed measurements across different providers.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="container faq-section">
      <h2 className="section-title">FREQUENTLY ASKED QUESTIONS</h2>
      <div className="faq-list">
        {faqData.map((item, i) => (
          <div key={i} className={`faq-item ${openIndex === i ? 'open' : ''}`}>
            <button
              className="faq-question"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              <span>{item.q}</span>
              <span className="faq-icon">{openIndex === i ? '−' : '+'}</span>
            </button>
            <div className="faq-answer-wrap" style={{ maxHeight: openIndex === i ? '300px' : '0' }}>
              <p className="faq-answer">{item.a}</p>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .faq-section {
          margin-bottom: 1.25rem;
        }
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .faq-item {
          border-bottom: 1px solid var(--border-color);
        }
        .faq-item:first-child {
          border-top: 1px solid var(--border-color);
        }
        .faq-question {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: none;
          border: none;
          padding: 0.55rem 0;
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
          cursor: pointer;
          text-align: left;
          gap: 1rem;
          transition: color 0.2s;
        }
        .faq-question:hover {
          color: var(--accent-primary);
        }
        .faq-icon {
          font-size: 1.25rem;
          flex-shrink: 0;
          color: var(--text-muted);
          transition: transform 0.2s;
        }
        .faq-answer-wrap {
          overflow: hidden;
          transition: max-height 0.3s ease;
        }
        .faq-answer {
          padding-bottom: 0.55rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
      `}</style>
    </section>
  );
}
