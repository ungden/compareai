import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface ProviderStats {
  id: string;
  name: string;
  modelsSupported: number;
  avgTtft: number;
  avgSpeed: number;
  priceLevel: string;
}

const providers: ProviderStats[] = [
  { id: 'together', name: 'Together AI', modelsSupported: 150, avgTtft: 0.25, avgSpeed: 120, priceLevel: 'Low' },
  { id: 'fireworks', name: 'Fireworks AI', modelsSupported: 85, avgTtft: 0.20, avgSpeed: 180, priceLevel: 'Low' },
  { id: 'groq', name: 'Groq', modelsSupported: 15, avgTtft: 0.15, avgSpeed: 800, priceLevel: 'Medium' },
  { id: 'deepinfra', name: 'DeepInfra', modelsSupported: 40, avgTtft: 0.35, avgSpeed: 90, priceLevel: 'Lowest' },
  { id: 'anyscale', name: 'Anyscale', modelsSupported: 35, avgTtft: 0.28, avgSpeed: 110, priceLevel: 'Medium' },
  { id: 'octoai', name: 'OctoAI', modelsSupported: 25, avgTtft: 0.22, avgSpeed: 150, priceLevel: 'Low' },
];

export default function ProvidersPage() {
  const sortedProviders = [...providers].sort((a, b) => a.avgTtft - b.avgTtft);

  return (
    <>
      <Navbar />
      <main className="main-content">
        <div className="container" style={{ padding: '3rem 0', minHeight: '80vh' }}>
          <h1 className="hero-title" style={{ marginBottom: '0.5rem' }}>API Providers Leaderboard</h1>
          <p className="hero-subtitle" style={{ marginBottom: '2.5rem' }}>
            Compare the latency, speed, and pricing of top serverless inference providers for open-weights models.
          </p>

          <div className="providers-table-wrap glass-panel">
            <table className="providers-table">
              <thead>
                <tr>
                  <th className="th-rank">#</th>
                  <th>Provider</th>
                  <th>Models Available</th>
                  <th>Avg TTFT (s)</th>
                  <th>Avg Speed (t/s)</th>
                  <th>Pricing Level</th>
                </tr>
              </thead>
              <tbody>
                {sortedProviders.map((p, index) => (
                  <tr key={p.id} className="table-row">
                    <td className="td-rank">{index + 1}</td>
                    <td className="td-name">{p.name}</td>
                    <td className="td-num">{p.modelsSupported}+</td>
                    <td className="td-num highlight-good">
                      <div className="bar-wrapper">
                        <span>{p.avgTtft.toFixed(2)}s</span>
                        <div className="tiny-bar" style={{ width: `${p.avgTtft * 100}px` }}></div>
                      </div>
                    </td>
                    <td className="td-num">
                      <div className="bar-wrapper">
                        <span>{p.avgSpeed}</span>
                        <div className="tiny-bar speed" style={{ width: `${(p.avgSpeed / 800) * 100}px` }}></div>
                      </div>
                    </td>
                    <td>
                      <span className={`price-badge ${p.priceLevel.toLowerCase()}`}>{p.priceLevel}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <style>{`
          .providers-table-wrap {
            padding: 0;
            overflow-x: auto;
          }
          .providers-table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
          }
          th {
            padding: 1rem;
            font-size: 0.75rem;
            font-weight: 700;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            border-bottom: 2px solid var(--border-color);
            background: rgba(0,0,0,0.02);
          }
          td {
            padding: 1rem;
            border-bottom: 1px solid var(--border-color);
            vertical-align: middle;
          }
          .table-row:hover {
            background: rgba(0,0,0,0.01);
          }
          .td-rank {
            width: 40px;
            text-align: center;
            font-weight: 600;
            color: var(--text-muted);
          }
          .td-name {
            font-weight: 700;
            font-size: 0.95rem;
            color: var(--text-primary);
          }
          .td-num {
            font-variant-numeric: tabular-nums;
            font-weight: 600;
            color: var(--text-secondary);
          }
          .bar-wrapper {
            display: flex;
            align-items: center;
            gap: 10px;
          }
          .tiny-bar {
            height: 4px;
            background: var(--color-google);
            border-radius: 2px;
          }
          .tiny-bar.speed {
            background: var(--color-openai);
          }
          .price-badge {
            font-size: 0.75rem;
            padding: 4px 10px;
            border-radius: 20px;
            font-weight: 600;
            background: var(--btn-bg);
            border: 1px solid var(--border-color);
          }
          .price-badge.lowest { color: #10b981; border-color: rgba(16, 185, 129, 0.3); background: rgba(16, 185, 129, 0.05); }
          .price-badge.low { color: #8b5cf6; border-color: rgba(139, 92, 246, 0.3); background: rgba(139, 92, 246, 0.05); }
          .price-badge.medium { color: #f59e0b; border-color: rgba(245, 158, 11, 0.3); background: rgba(245, 158, 11, 0.05); }
        `}</style>
      </main>
      <Footer />
    </>
  );
}
