import React, { useEffect, useState } from 'react';

export default function LedgerResults({ 
  invested, 
  returns, 
  maturity, 
  formatCurrency,
  onCalculate
}) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleCalculate = () => {
    setIsAnimating(true);
    if (onCalculate) onCalculate();
    setTimeout(() => setIsAnimating(false), 300);
  };

  const total = invested + returns;
  const investedPercent = total > 0 ? (invested / total) * 100 : 0;
  const returnsPercent = total > 0 ? (returns / total) * 100 : 0;

  return (
    <div className="ledger-container">
      <div className="ledger-item">
        <span className="ledger-label">Total invested</span>
        <span className="ledger-value data-font">{formatCurrency(invested)}</span>
      </div>
      <div className="ledger-item">
        <span className="ledger-label">Estimated returns</span>
        <span className="ledger-value returns data-font">{formatCurrency(returns)}</span>
      </div>
      
      <div className="ledger-bar-container" aria-hidden="true">
        <div className="ledger-bar-invested" style={{ width: `${investedPercent}%` }}></div>
        <div className="ledger-bar-returns" style={{ width: `${returnsPercent}%` }}></div>
      </div>

      <div className="ledger-item ledger-total">
        <span className="ledger-label">Maturity value</span>
        <span className={`ledger-value data-font ${isAnimating ? 'animate-pulse' : ''}`}>
          {formatCurrency(maturity)}
        </span>
      </div>

      <button className="btn-calculate" onClick={handleCalculate}>
        Calculate
      </button>
    </div>
  );
}
