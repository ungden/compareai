import { modelsData } from '../data/models';

export default function Highlights() {
  const bestQuality = [...modelsData].sort((a, b) => b.qualityScore - a.qualityScore)[0];
  const fastest = [...modelsData].sort((a, b) => b.speedTps - a.speedTps)[0];
  const cheapest = [...modelsData].sort((a, b) => {
    const blendA = (a.inputPrice * 3 + a.outputPrice) / 4;
    const blendB = (b.inputPrice * 3 + b.outputPrice) / 4;
    return blendA - blendB;
  })[0];
  const bestOpenSource = [...modelsData]
    .filter(m => m.isOpenSource)
    .sort((a, b) => b.qualityScore - a.qualityScore)[0];

  const highlights = [
    {
      label: '#1 Quality',
      model: bestQuality.name,
      provider: bestQuality.provider,
      value: bestQuality.qualityScore.toFixed(1),
      unit: 'score',
      icon: '🏆',
      color: 'var(--accent-primary)',
    },
    {
      label: 'Fastest',
      model: fastest.name,
      provider: fastest.provider,
      value: fastest.speedTps.toString(),
      unit: 't/s',
      icon: '⚡',
      color: '#10b981',
    },
    {
      label: 'Most Affordable',
      model: cheapest.name,
      provider: cheapest.provider,
      value: `$${((cheapest.inputPrice * 3 + cheapest.outputPrice) / 4).toFixed(2)}`,
      unit: '/1M tokens',
      icon: '💰',
      color: '#f59e0b',
    },
    {
      label: 'Best Open Source',
      model: bestOpenSource.name,
      provider: bestOpenSource.provider,
      value: bestOpenSource.qualityScore.toFixed(1),
      unit: 'score',
      icon: '🔓',
      color: 'var(--accent-secondary)',
    },
  ];

  return (
    <section className="container highlights-section">
      <h2 className="section-title">HIGHLIGHTS</h2>
      <div className="highlights-grid">
        {highlights.map((h, i) => (
          <div key={i} className="highlight-card glass-panel hover-glow">
            <div className="highlight-icon">{h.icon}</div>
            <div className="highlight-label" style={{ color: h.color }}>{h.label}</div>
            <div className="highlight-model">{h.model}</div>
            <div className="highlight-provider">{h.provider}</div>
            <div className="highlight-value">
              <span style={{ color: h.color }}>{h.value}</span>
              <span className="highlight-unit">{h.unit}</span>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .highlights-section {
          margin-bottom: 2rem;
        }
        .section-title {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
          text-transform: uppercase;
        }
        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }
        @media (max-width: 1024px) {
          .highlights-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .highlights-grid {
            grid-template-columns: 1fr;
          }
        }
        .highlight-card {
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          cursor: default;
        }
        .highlight-card:hover {
          transform: translateY(-1px);
        }
        .highlight-icon {
          font-size: 1.25rem;
          margin-bottom: 0.25rem;
        }
        .highlight-label {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .highlight-model {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .highlight-provider {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .highlight-value {
          margin-top: 0.25rem;
          font-size: 1.25rem;
          font-weight: 800;
          display: flex;
          align-items: baseline;
          gap: 0.25rem;
        }
        .highlight-unit {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
}
