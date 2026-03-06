import { modelsData } from '@/data/models';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PricingCalculator from '@/components/PricingCalculator';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return modelsData.map((model) => ({
        slug: model.id,
    }));
}

export default function ModelDetail({ params }: { params: { slug: string } }) {
    const model = modelsData.find((m) => m.id === params.slug);

    if (!model) {
        notFound();
    }

    // Create a relative scoring for a simple bar chart breakdown
    const maxContext = Math.max(...modelsData.map((m) => m.contextWindow));
    const maxSpeed = Math.max(...modelsData.map((m) => m.speedTps));

    return (
        <>
            <Navbar />
            <main className="main-content">
                <div className="container" style={{ padding: '3rem 0' }}>

                    <div className="model-header glass-panel">
                        <div className="model-title-area">
                            <div className={`provider-logo-large logo-${model.provider.toLowerCase()}`}>
                                {model.provider.charAt(0)}
                            </div>
                            <div className="title-text">
                                <span className="provider-name">{model.provider}</span>
                                <h1 className="model-name-large">{model.name}</h1>
                                <div className="tags-row">
                                    {model.isReasoning && <span className="tag reasoning">Reasoning</span>}
                                    {model.isOpenSource && <span className="tag open-source">Open Weights</span>}
                                </div>
                            </div>
                        </div>

                        <div className="quick-metrics">
                            <div className="metric-box">
                                <span className="metric-label">Quality Score</span>
                                <span className="metric-value">{model.qualityScore.toFixed(1)}</span>
                            </div>
                            <div className="metric-box">
                                <span className="metric-label">Context Window</span>
                                <span className="metric-value">{(model.contextWindow / 1000).toFixed(0)}k</span>
                            </div>
                            <div className="metric-box">
                                <span className="metric-label">Speed</span>
                                <span className="metric-value">{model.speedTps} <span className="unit">t/s</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="details-grid">
                        {/* Left Column: Stats & Breakdown */}
                        <div className="stats-column">
                            <div className="glass-panel breakdown-card">
                                <h3 className="card-title">Performance Breakdown</h3>
                                <div className="breakdown-list">

                                    <div className="breakdown-item">
                                        <div className="b-label">
                                            <span>Quality (Score)</span>
                                            <span>{model.qualityScore}/100</span>
                                        </div>
                                        <div className="b-track">
                                            <div className="b-fill" style={{ width: `${model.qualityScore}%`, background: 'var(--accent-primary)' }}></div>
                                        </div>
                                    </div>

                                    <div className="breakdown-item">
                                        <div className="b-label">
                                            <span>Speed (Tokens/sec)</span>
                                            <span>{model.speedTps} t/s</span>
                                        </div>
                                        <div className="b-track">
                                            <div className="b-fill" style={{ width: `${(model.speedTps / maxSpeed) * 100}%`, background: 'var(--accent-secondary)' }}></div>
                                        </div>
                                    </div>

                                    <div className="breakdown-item">
                                        <div className="b-label">
                                            <span>Context Size</span>
                                            <span>{(model.contextWindow / 1000)}k</span>
                                        </div>
                                        <div className="b-track">
                                            <div className="b-fill" style={{ width: `${(model.contextWindow / maxContext) * 100}%`, background: 'var(--color-anthropic)' }}></div>
                                        </div>
                                    </div>

                                    <div className="breakdown-item">
                                        <div className="b-label">
                                            <span>Latency (TTFT)</span>
                                            <span>{model.latencyTtft}s</span>
                                        </div>
                                        <div className="b-track">
                                            {/* Lower is better, invert scale for display */}
                                            <div className="b-fill" style={{ width: `${100 - (model.latencyTtft * 30)}%`, background: 'var(--color-google)' }}></div>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="glass-panel breakdown-card">
                                <h3 className="card-title">API Pricing</h3>
                                <div className="price-row">
                                    <div className="price-col">
                                        <span className="p-label">Input Price</span>
                                        <span className="p-value">${model.inputPrice.toFixed(2)}<span className="p-unit">/1M tokens</span></span>
                                    </div>
                                    <div className="price-col">
                                        <span className="p-label">Output Price</span>
                                        <span className="p-value">${model.outputPrice.toFixed(2)}<span className="p-unit">/1M tokens</span></span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Pricing Calculator */}
                        <div className="calculator-column">
                            <PricingCalculator inputPrice={model.inputPrice} outputPrice={model.outputPrice} />
                        </div>
                    </div>

                </div>

                <style>{`
          .model-header {
            padding: 2rem;
            margin-bottom: 2rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 2rem;
          }
          
          .model-title-area {
            display: flex;
            align-items: center;
            gap: 1.5rem;
          }
          .provider-logo-large {
            width: 80px;
            height: 80px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2.5rem;
            font-weight: 800;
            color: white;
            box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          }
          .logo-openai { background: var(--color-openai); }
          .logo-google { background: var(--color-google); }
          .logo-anthropic { background: var(--color-anthropic); }
          .logo-meta { background: var(--color-meta); }
          .logo-mistral { background: #fbc02d; }
          .logo-xai { background: #000; }
          .logo-deepseek { background: var(--color-deepseek); }

          .title-text {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }
          .provider-name {
            font-size: 0.9rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: 600;
          }
          .model-name-large {
            font-size: 2.5rem;
            font-weight: 800;
            line-height: 1.1;
            color: var(--text-primary);
          }
          .tags-row {
            display: flex;
            gap: 0.5rem;
            margin-top: 0.5rem;
          }
          .tag {
            padding: 4px 10px;
            border-radius: var(--radius-full);
            font-size: 0.75rem;
            font-weight: 600;
            border: 1px solid;
          }
          .tag.reasoning {
            color: #8b5cf6;
            border-color: rgba(139, 92, 246, 0.3);
            background: rgba(139, 92, 246, 0.05);
          }
          .tag.open-source {
            color: #10b981;
            border-color: rgba(16, 185, 129, 0.3);
            background: rgba(16, 185, 129, 0.05);
          }

          .quick-metrics {
            display: flex;
            gap: 1.5rem;
          }
          .metric-box {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
            align-items: flex-end;
          }
          .metric-label {
            font-size: 0.75rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-weight: 600;
          }
          .metric-value {
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--text-primary);
          }
          .unit {
            font-size: 0.9rem;
            font-weight: 500;
            color: var(--text-secondary);
          }

          /* Details Grid */
          .details-grid {
            display: grid;
            grid-template-columns: 1.5fr 1fr;
            gap: 2rem;
          }
          
          .breakdown-card {
            padding: 1.5rem;
            margin-bottom: 2rem;
          }
          .card-title {
            font-size: 1.1rem;
            font-weight: 700;
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 1px solid var(--border-color);
          }
          
          .breakdown-list {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
          }
          .breakdown-item {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
          }
          .b-label {
            display: flex;
            justify-content: space-between;
            font-size: 0.85rem;
            font-weight: 600;
            color: var(--text-secondary);
          }
          .b-track {
            height: 8px;
            background: var(--btn-bg);
            border-radius: var(--radius-full);
            overflow: hidden;
          }
          .b-fill {
            height: 100%;
            border-radius: var(--radius-full);
            transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .price-row {
            display: flex;
            gap: 2rem;
          }
          .price-col {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }
          .p-label {
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
          .p-value {
            font-size: 1.25rem;
            font-weight: 800;
            color: var(--text-primary);
            display: flex;
            align-items: baseline;
            gap: 0.25rem;
          }
          .p-unit {
            font-size: 0.8rem;
            font-weight: 500;
            color: var(--text-secondary);
          }

          @media (max-width: 900px) {
            .details-grid {
              grid-template-columns: 1fr;
            }
            .model-header {
              flex-direction: column;
              align-items: flex-start;
            }
            .quick-metrics {
              width: 100%;
              justify-content: space-between;
            }
            .metric-box {
              align-items: flex-start;
            }
          }
        `}</style>
            </main>
            <Footer />
        </>
    );
}
