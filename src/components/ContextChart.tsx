'use client';
import { modelsData } from '../data/models';
import { getProviderColor } from '../data/models';

export default function ContextChart() {
    // Sort models by context window descending
    const sortedModels = [...modelsData].sort((a, b) => b.contextWindow - a.contextWindow);
    // Find max value to determine the scale
    const maxContext = Math.max(...modelsData.map(m => m.contextWindow));

    return (
        <section className="chart-section container glass-panel animate-fade-in">
            <h2 className="section-title text-gradient">Context Window Comparison</h2>
            <p className="chart-subtitle">Maximum context length measured in tokens for the top models.</p>

            <div className="chart-container">
                <div className="bar-chart-area">
                    {sortedModels.slice(0, 15).map(model => (
                        <div key={model.id} className="bar-row">
                            <div className="bar-label">
                                <span className="model-name">{model.name}</span>
                                <span className="model-provider">{model.provider}</span>
                            </div>
                            <div className="bar-track">
                                <div
                                    className="bar-fill"
                                    style={{
                                        width: `${(model.contextWindow / maxContext) * 100}%`,
                                        backgroundColor: getProviderColor(model.provider)
                                    }}
                                ></div>
                                <span className="bar-value">{(model.contextWindow / 1000).toLocaleString()}k</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .chart-section {
          margin-bottom: 2rem;
          padding: 1.5rem;
        }
        .chart-subtitle {
          color: var(--text-muted);
          font-size: 0.85rem;
          margin-bottom: 1.25rem;
        }
        .chart-container {
          padding: 0.5rem 0;
        }
        .bar-chart-area {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .bar-row {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .bar-label {
          width: 150px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          text-align: right;
          flex-shrink: 0;
        }
        .model-name {
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--text-primary);
          line-height: 1.2;
        }
        .model-provider {
          font-size: 0.7rem;
          color: var(--text-muted);
        }
        .bar-track {
          flex: 1;
          height: 24px;
          background: var(--btn-bg);
          border-radius: var(--radius-sm);
          position: relative;
          display: flex;
          align-items: center;
        }
        .bar-fill {
          height: 100%;
          border-radius: var(--radius-sm);
          transition: width 0.5s ease-out;
        }
        .bar-value {
          position: absolute;
          left: 10px;
          font-size: 0.75rem;
          font-weight: 700;
          color: #fff;
          text-shadow: 0 1px 2px rgba(0,0,0,0.5);
          white-space: nowrap;
        }
        
        @media (max-width: 768px) {
          .bar-row {
            flex-direction: column;
            align-items: stretch;
            gap: 0.25rem;
          }
          .bar-label {
            width: 100%;
            align-items: flex-start;
            text-align: left;
            flex-direction: row;
            gap: 0.5rem;
            align-items: baseline;
          }
        }
      `}</style>
        </section>
    );
}
