'use client';
import { useState } from 'react';

interface PricingCalculatorProps {
    inputPrice: number;
    outputPrice: number;
}

export default function PricingCalculator({ inputPrice, outputPrice }: PricingCalculatorProps) {
    const [inputTokens, setInputTokens] = useState<number>(1000000); // 1M def
    const [outputTokens, setOutputTokens] = useState<number>(100000); // 100k def

    const formatTokens = (num: number) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
        return num.toString();
    };

    const totalInputCost = (inputTokens / 1000000) * inputPrice;
    const totalOutputCost = (outputTokens / 1000000) * outputPrice;
    const totalCost = totalInputCost + totalOutputCost;

    return (
        <div className="pricing-calculator glass-panel">
            <h3 className="calc-title">Cost Calculator</h3>
            <p className="calc-subtitle">Estimate API costs for a specific workload.</p>

            <div className="calc-grid">
                <div className="input-group">
                    <label>Input Tokens / Month</label>
                    <div className="range-wrapper">
                        <input
                            type="range"
                            min="0"
                            max="50000000"
                            step="100000"
                            value={inputTokens}
                            onChange={e => setInputTokens(Number(e.target.value))}
                        />
                        <span className="token-val">{formatTokens(inputTokens)}</span>
                    </div>
                    <div className="cost-breakdown">
                        <span>${inputPrice.toFixed(2)} / 1M</span>
                        <span className="subtotal">${totalInputCost.toFixed(2)}</span>
                    </div>
                </div>

                <div className="input-group">
                    <label>Output Tokens / Month</label>
                    <div className="range-wrapper">
                        <input
                            type="range"
                            min="0"
                            max="50000000"
                            step="100000"
                            value={outputTokens}
                            onChange={e => setOutputTokens(Number(e.target.value))}
                        />
                        <span className="token-val">{formatTokens(outputTokens)}</span>
                    </div>
                    <div className="cost-breakdown">
                        <span>${outputPrice.toFixed(2)} / 1M</span>
                        <span className="subtotal">${totalOutputCost.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <div className="total-cost">
                <span className="total-label">Estimated Total</span>
                <span className="total-value">${totalCost.toFixed(2)}</span>
            </div>

            <style>{`
        .pricing-calculator {
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-color);
          background: var(--bg-surface);
        }
        .calc-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }
        .calc-subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }
        .calc-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .input-group label {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }
        .range-wrapper {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }
        input[type=range] {
          flex: 1;
          -webkit-appearance: none;
          height: 6px;
          background: var(--btn-bg);
          border-radius: 3px;
          outline: none;
        }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--accent-primary);
          cursor: pointer;
          transition: transform 0.1s;
        }
        input[type=range]::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }
        .token-val {
          font-size: 0.9rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          width: 60px;
          text-align: right;
        }
        .cost-breakdown {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .subtotal {
          font-weight: 600;
          color: var(--text-primary);
        }
        .total-cost {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
        }
        .total-label {
          font-weight: 600;
          color: var(--text-secondary);
        }
        .total-value {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--accent-primary);
        }
      `}</style>
        </div>
    );
}
