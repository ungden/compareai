import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h4 className="footer-heading">Products & Resources</h4>
          <ul className="footer-links">
            <li><Link href="/">Leaderboard</Link></li>
            <li><Link href="/models">Models</Link></li>
            <li><Link href="/articles">Articles</Link></li>
            <li><Link href="/methodology">Methodology</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">CompareAI</h4>
          <ul className="footer-links">
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/terms">Terms of Use</Link></li>
            <li><Link href="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4 className="footer-heading">Stay Connected</h4>
          <p className="footer-text">Subscribe to our newsletter for the latest AI model benchmarks and analysis.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="your@email.com" className="newsletter-input" />
            <button className="newsletter-btn">Subscribe</button>
          </div>
          <div className="social-links">
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="X/Twitter">𝕏</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">in</a>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Discord">⌬</a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} CompareAI. Inspired by <a href="https://artificialanalysis.ai" target="_blank" rel="noopener noreferrer">ArtificialAnalysis.ai</a></p>
      </div>
      <style>{`
        .footer {
          border-top: 1px solid var(--border-color);
          padding: 1.25rem 0 0.75rem;
          margin-top: auto;
          background: var(--bg-surface);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1.5fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
        .footer-heading {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-primary);
          margin-bottom: 1rem;
        }
        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .footer-links a {
          font-size: 0.9rem;
          color: var(--text-secondary);
          transition: color 0.2s;
        }
        .footer-links a:hover {
          color: var(--accent-primary);
        }
        .footer-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        .newsletter-form {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .newsletter-input {
          flex: 1;
          padding: 0.5rem 0.75rem;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          background: var(--bg-base);
          color: var(--text-primary);
          font-size: 0.85rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .newsletter-input:focus {
          border-color: var(--accent-primary);
        }
        .newsletter-btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: var(--radius-md);
          background: var(--accent-primary);
          color: white;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .newsletter-btn:hover {
          opacity: 0.9;
        }
        .social-links {
          display: flex;
          gap: 0.75rem;
        }
        .social-link {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-secondary);
          transition: all 0.2s;
        }
        .social-link:hover {
          color: var(--accent-primary);
          border-color: var(--accent-primary);
        }
        .footer-bottom {
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
          text-align: center;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .footer-bottom a {
          color: var(--accent-primary);
          transition: opacity 0.2s;
        }
        .footer-bottom a:hover {
          opacity: 0.8;
        }
      `}</style>
    </footer>
  );
}
