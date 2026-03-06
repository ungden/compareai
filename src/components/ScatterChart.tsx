'use client';
import { modelsData, getProviderColor } from '../data/models';

export default function ScatterChart() {
  // Quality (Y-axis) vs Blended Price (X-axis)
  const points = modelsData.map(m => ({
    ...m,
    blendedPrice: (m.inputPrice * 3 + m.outputPrice) / 4,
  }));

  const maxPrice = Math.max(...points.map(p => p.blendedPrice));
  const minQuality = Math.min(...points.map(p => p.qualityScore));
  const maxQuality = Math.max(...points.map(p => p.qualityScore));

  // Chart dimensions
  const chartW = 100; // percent
  const chartH = 400; // px

  const getX = (price: number) => {
    // Log scale for price (better distribution)
    const logMin = Math.log10(0.05);
    const logMax = Math.log10(maxPrice + 1);
    const logVal = Math.log10(price + 0.05);
    return ((logVal - logMin) / (logMax - logMin)) * 90 + 5; // 5% to 95%
  };

  const getY = (quality: number) => {
    const range = maxQuality - minQuality + 5;
    return chartH - ((quality - minQuality + 2.5) / range) * (chartH - 40) - 20;
  };

  return (
    <section className="container chart-section">
      <h2 className="section-title">QUALITY vs PRICE</h2>
      <p className="chart-subtitle">Higher quality, lower price = better value</p>
      <div className="chart-container glass-panel">
        <div className="chart-area" style={{ height: `${chartH}px` }}>
          {/* Y-axis label */}
          <div className="axis-label axis-y">Quality Score →</div>
          {/* X-axis label */}
          <div className="axis-label axis-x">Price ($/1M tokens, blended) →</div>

          {/* Grid lines */}
          {[75, 80, 85, 90, 95].map(q => (
            <div key={q} className="grid-line-h" style={{ bottom: `${((q - minQuality + 2.5) / (maxQuality - minQuality + 5)) * (chartH - 40) + 20}px` }}>
              <span className="grid-label">{q}</span>
            </div>
          ))}

          {/* Data Points */}
          {points.map(p => (
            <div
              key={p.id}
              className="data-point"
              style={{
                left: `${getX(p.blendedPrice)}%`,
                top: `${getY(p.qualityScore)}px`,
                backgroundColor: getProviderColor(p.provider),
              }}
              title={`${p.name} (${p.provider})\nQuality: ${p.qualityScore}\nPrice: $${p.blendedPrice.toFixed(2)}/1M`}
            >
              <div className="point-tooltip">
                <strong>{p.name}</strong>
                <br />
                Quality: {p.qualityScore} | ${p.blendedPrice.toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="chart-legend">
          {Array.from(new Set(modelsData.map(m => m.provider))).map(provider => (
            <div key={provider} className="legend-item">
              <div className="legend-dot" style={{ backgroundColor: getProviderColor(provider) }}></div>
              <span>{provider}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .chart-section {
          margin-bottom: 1.25rem;
        }
        .chart-subtitle {
          color: var(--text-muted);
          font-size: 0.78rem;
          margin-bottom: 0.4rem;
        }
        .chart-container {
          padding: 0.75rem;
        }
        .chart-area {
          position: relative;
          width: 100%;
          overflow: visible;
        }
        .axis-label {
          position: absolute;
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .axis-y {
          top: 0;
          left: 0;
        }
        .axis-x {
          bottom: 0;
          right: 0;
        }
        .grid-line-h {
          position: absolute;
          left: 40px;
          right: 0;
          height: 1px;
          background: var(--border-color);
        }
        .grid-label {
          position: absolute;
          left: -35px;
          top: -8px;
          font-size: 0.7rem;
          color: var(--text-muted);
          font-family: monospace;
        }
        .data-point {
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          z-index: 2;
        }
        .data-point:hover {
          transform: translate(-50%, -50%) scale(1.8);
          box-shadow: 0 0 12px currentColor;
          z-index: 10;
        }
        .point-tooltip {
          display: none;
          position: absolute;
          bottom: 120%;
          left: 50%;
          transform: translateX(-50%);
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 0.5rem 0.75rem;
          font-size: 0.75rem;
          white-space: nowrap;
          color: var(--text-primary);
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          z-index: 20;
        }
        .data-point:hover .point-tooltip {
          display: block;
        }
        .chart-legend {
          display: flex;
          gap: 1.25rem;
          flex-wrap: wrap;
          margin-top: 1.25rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
        }
        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          flex-shrink: 0;
        }
      `}</style>
    </section>
  );
}
