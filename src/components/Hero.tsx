export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
      </div>
      <div className="container hero-content">
        <div className="badge animate-fade-in badge-new">
          <span className="badge-dot"></span> Live Leaderboard
        </div>
        <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Compare over 100 <span className="text-gradient-accent">AI Models</span>
        </h1>
        <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Ranking the performance of top LLMs from OpenAI, Google, DeepSeek & others across intelligence, price, and speed.
        </p>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          padding: 3rem 0 1.5rem;
          overflow: hidden;
          text-align: center;
        }
        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: -1;
          overflow: hidden;
          pointer-events: none;
        }
        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.06;
        }
        .orb-1 {
          top: -20%;
          left: -10%;
          width: 600px;
          height: 600px;
          background: var(--accent-primary);
        }
        .orb-2 {
          top: -10%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: var(--accent-secondary);
        }
        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-md);
          max-width: 800px;
          position: relative;
          z-index: 10;
        }
        .badge-new {
          background: var(--accent-glow);
          border-color: rgba(59, 130, 246, 0.3);
          color: var(--accent-primary);
          padding: 6px 16px;
          font-size: 0.85rem;
          gap: 8px;
        }
        .badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #3b82f6;
          box-shadow: 0 0 10px #3b82f6;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
          100% { opacity: 1; transform: scale(1); }
        }
        .hero-title {
          font-size: 2.5rem;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.02em;
        }
        .hero-subtitle {
          font-size: 1rem;
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.5;
        }
        @media (max-width: 768px) {
          .hero-section {
            padding: 2rem 0 1.5rem;
          }
          .hero-title {
            font-size: 2rem;
          }
          .hero-subtitle {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </section>
  );
}
