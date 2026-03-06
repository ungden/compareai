'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="glass-header sticky-nav">
      <div className="container nav-container">
        <Link href="/" className="logo-link">
          <div className="logo-icon"></div>
          <span className="logo-text text-gradient">Compare<span className="text-primary-var">AI</span></span>
        </Link>
        <div className="nav-links">
          <Link href="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}>Leaderboard</Link>
          <Link href="/models" className={`nav-link ${pathname.startsWith('/models') ? 'active' : ''}`}>Models</Link>
          <Link href="/providers" className={`nav-link ${pathname.startsWith('/providers') ? 'active' : ''}`}>API Providers</Link>
          <Link href="/trends" className={`nav-link ${pathname.startsWith('/trends') ? 'active' : ''}`}>AI Trends</Link>
          <Link href="/about" className={`nav-link ${pathname.startsWith('/about') ? 'active' : ''}`}>About</Link>
        </div>
        <div className="nav-actions">
          <button className="btn-primary glass-panel hover-glow">
            Log in
          </button>
        </div>
      </div>
      <style>{`
        .sticky-nav {
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }
        .logo-link {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }
        .logo-icon {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          box-shadow: 0 0 15px var(--accent-glow);
        }
        .logo-text {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        .text-primary-var {
          color: var(--text-primary);
        }
        .nav-links {
          display: none;
        }
        @media (min-width: 768px) {
          .nav-links {
            display: flex;
            align-items: center;
            gap: var(--spacing-lg);
          }
        }
        .nav-link {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color 0.2s ease;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--text-primary);
        }
        .btn-primary {
          padding: 8px 16px;
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text-primary);
          cursor: pointer;
          background: var(--btn-bg);
          border: 1px solid var(--border-color);
          transition: all 0.2s ease;
        }
        .btn-primary:hover {
          background: var(--glass-hover-bg);
        }
      `}</style>
    </nav>
  );
}
