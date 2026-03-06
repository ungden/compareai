'use client';
import { useState } from 'react';
import { Provider, modelsData, getProviderColor } from '../data/models';

type SortField = 'qualityScore' | 'speedTps' | 'latencyTtft' | 'blendedPrice' | 'outputPrice' | 'contextWindow';
type SortOrder = 'asc' | 'desc';

const getBlendedPrice = (input: number, output: number) => (input * 3 + output) / 4;

const providerLogos: Record<string, string> = {
  OpenAI: '◉',
  Google: 'G',
  Anthropic: 'A',
  DeepSeek: 'D',
  Meta: 'M',
  Mistral: '◆',
  xAI: 'X',
};

export default function ModelTable() {
  const [sortField, setSortField] = useState<SortField>('qualityScore');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filterProvider, setFilterProvider] = useState<Provider | 'All'>('All');
  const [showReasoning, setShowReasoning] = useState<'all' | 'reasoning' | 'non-reasoning'>('all');
  const [showOpenSource, setShowOpenSource] = useState<'all' | 'open' | 'proprietary'>('all');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder(field === 'blendedPrice' || field === 'outputPrice' || field === 'latencyTtft' ? 'asc' : 'desc');
    }
  };

  const filteredModels = modelsData.filter(model => {
    if (filterProvider !== 'All' && model.provider !== filterProvider) return false;
    if (showReasoning === 'reasoning' && !model.isReasoning) return false;
    if (showReasoning === 'non-reasoning' && model.isReasoning) return false;
    if (showOpenSource === 'open' && !model.isOpenSource) return false;
    if (showOpenSource === 'proprietary' && model.isOpenSource) return false;
    return true;
  });

  const sortedModels = [...filteredModels].sort((a, b) => {
    let valA: number, valB: number;
    if (sortField === 'blendedPrice') {
      valA = getBlendedPrice(a.inputPrice, a.outputPrice);
      valB = getBlendedPrice(b.inputPrice, b.outputPrice);
    } else {
      valA = a[sortField];
      valB = b[sortField];
    }
    return sortOrder === 'asc' ? valA - valB : valB - valA;
  });

  const providers = ['All', ...Array.from(new Set(modelsData.map(m => m.provider)))];
  const maxQuality = Math.max(...modelsData.map(m => m.qualityScore));
  const maxSpeed = Math.max(...modelsData.map(m => m.speedTps));
  const sortIcon = (field: SortField) => sortField === field ? (sortOrder === 'asc' ? ' ↑' : ' ↓') : '';

  return (
    <section className="container table-section">
      {/* Filters Row */}
      <div className="filters-bar">
        <div className="filter-group">
          <span className="filter-label">Provider</span>
          <div className="filter-pills">
            {providers.map(provider => (
              <button
                key={provider}
                className={`pill ${filterProvider === provider ? 'active' : ''}`}
                onClick={() => setFilterProvider(provider as Provider | 'All')}
              >
                {provider}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label">Type</span>
          <div className="filter-pills">
            {(['all', 'reasoning', 'non-reasoning'] as const).map(v => (
              <button key={v} className={`pill ${showReasoning === v ? 'active' : ''}`} onClick={() => setShowReasoning(v)}>
                {v === 'all' ? 'All' : v === 'reasoning' ? 'Reasoning' : 'Non-Reasoning'}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label">Openness</span>
          <div className="filter-pills">
            {(['all', 'open', 'proprietary'] as const).map(v => (
              <button key={v} className={`pill ${showOpenSource === v ? 'active' : ''}`} onClick={() => setShowOpenSource(v)}>
                {v === 'all' ? 'All' : v === 'open' ? 'Open Weights' : 'Proprietary'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="results-count">{sortedModels.length} models</div>

      {/* Table */}
      <div className="table-wrap">
        <table className="model-table">
          <thead>
            <tr>
              <th className="th-rank">#</th>
              <th className="th-model">Model</th>
              <th className="th-sortable" onClick={() => handleSort('qualityScore')}>
                Quality{sortIcon('qualityScore')}
              </th>
              <th className="th-sortable" onClick={() => handleSort('speedTps')}>
                Speed{sortIcon('speedTps')}
              </th>
              <th className="th-sortable" onClick={() => handleSort('latencyTtft')}>
                Latency{sortIcon('latencyTtft')}
              </th>
              <th className="th-sortable" onClick={() => handleSort('blendedPrice')}>
                Price{sortIcon('blendedPrice')}
              </th>
              <th className="th-sortable" onClick={() => handleSort('outputPrice')}>
                Output $/1M{sortIcon('outputPrice')}
              </th>
              <th className="th-sortable hide-mobile" onClick={() => handleSort('contextWindow')}>
                Context{sortIcon('contextWindow')}
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedModels.map((model, index) => {
              const blended = getBlendedPrice(model.inputPrice, model.outputPrice);
              return (
                <tr key={model.id} className="table-row">
                  <td className="td-rank">{index + 1}</td>
                  <td className="td-model">
                    <div className="model-info">
                      <div className="provider-logo" style={{ backgroundColor: getProviderColor(model.provider) }}>
                        {providerLogos[model.provider] || '?'}
                      </div>
                      <div className="model-name-group">
                        <span className="model-name">{model.name}</span>
                        <span className="model-provider">{model.provider}</span>
                      </div>
                      {model.isReasoning && <span className="tag tag-reasoning">Reasoning</span>}
                      {model.isOpenSource && <span className="tag tag-open">Open</span>}
                    </div>
                  </td>
                  <td className="td-metric">
                    <div className="metric-cell">
                      <span className="metric-val">{model.qualityScore.toFixed(1)}</span>
                      <div className="mini-bar">
                        <div className="mini-bar-fill" style={{
                          width: `${(model.qualityScore / maxQuality) * 100}%`,
                          background: 'linear-gradient(90deg, var(--accent-secondary), var(--accent-primary))'
                        }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="td-metric">
                    <div className="metric-cell">
                      <span className="metric-val">{model.speedTps} <span className="unit">t/s</span></span>
                      <div className="mini-bar">
                        <div className="mini-bar-fill" style={{
                          width: `${(model.speedTps / maxSpeed) * 100}%`,
                          background: 'var(--color-google)'
                        }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="td-num">{model.latencyTtft.toFixed(2)}s</td>
                  <td className="td-num">${blended.toFixed(2)}</td>
                  <td className="td-num">${model.outputPrice.toFixed(2)}</td>
                  <td className="td-num hide-mobile">{(model.contextWindow / 1000).toFixed(0)}k</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <style>{`
        .table-section {
          margin-bottom: 2rem;
        }

        /* Filters */
        .filters-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
          padding: 0.5rem 0.75rem;
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }
        .filter-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .filter-label {
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }
        .filter-pills {
          display: flex;
          gap: 0.25rem;
          flex-wrap: wrap;
        }
        .pill {
          background: var(--btn-bg);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 4px 10px;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
          white-space: nowrap;
        }
        .pill:hover {
          background: var(--glass-hover-bg);
          color: var(--text-primary);
        }
        .pill.active {
          background: var(--accent-primary);
          color: white;
          border-color: var(--accent-primary);
        }
        .results-count {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
          padding-left: 0.25rem;
        }

        /* Table */
        .table-wrap {
          overflow-x: auto;
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }
        .model-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        thead {
          position: sticky;
          top: 0;
          z-index: 5;
        }
        th {
          padding: 0.5rem 0.75rem;
          font-weight: 600;
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          border-bottom: 1px solid var(--border-color);
          white-space: nowrap;
          background: var(--bg-surface-elevated);
        }
        .th-sortable {
          cursor: pointer;
          user-select: none;
          transition: color 0.15s;
        }
        .th-sortable:hover {
          color: var(--text-primary);
        }
        .th-rank {
          width: 40px;
          text-align: center;
        }
        td {
          padding: 0.5rem 0.75rem;
          border-bottom: 1px solid var(--border-color);
          font-size: 0.85rem;
        }
        .table-row {
          transition: background 0.15s;
        }
        .table-row:hover {
          background: var(--glass-hover-bg);
        }
        .table-row:last-child td {
          border-bottom: none;
        }
        .td-rank {
          text-align: center;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        /* Model Cell */
        .model-info {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .provider-logo {
          width: 26px;
          height: 26px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.7rem;
          font-weight: 800;
          color: white;
          flex-shrink: 0;
        }
        .model-name-group {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .model-name {
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--text-primary);
          white-space: nowrap;
        }
        .model-provider {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        /* Tags */
        .tag {
          padding: 2px 8px;
          border-radius: var(--radius-full);
          font-size: 0.65rem;
          font-weight: 600;
          white-space: nowrap;
          border: 1px solid;
        }
        .tag-reasoning {
          background: rgba(139, 92, 246, 0.1);
          color: #7c3aed;
          border-color: rgba(139, 92, 246, 0.25);
        }
        .tag-open {
          background: rgba(16, 185, 129, 0.1);
          color: #059669;
          border-color: rgba(16, 185, 129, 0.25);
        }

        /* Metric cells */
        .metric-cell {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          width: 85px;
        }
        .metric-val {
          font-size: 0.85rem;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
        }
        .unit {
          font-size: 0.7rem;
          font-weight: 400;
          color: var(--text-muted);
        }
        .mini-bar {
          width: 100%;
          height: 4px;
          background: var(--btn-bg);
          border-radius: 2px;
          overflow: hidden;
        }
        .mini-bar-fill {
          height: 100%;
          border-radius: 2px;
          transition: width 0.4s ease;
        }

        /* Numeric cells */
        .td-num {
          font-variant-numeric: tabular-nums;
          font-size: 0.85rem;
          color: var(--text-secondary);
          white-space: nowrap;
        }

        @media (max-width: 1024px) {
          .hide-mobile { display: none; }
          .filters-bar { flex-direction: column; gap: 0.5rem; }
        }
      `}</style>
    </section>
  );
}
