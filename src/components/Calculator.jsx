import React, { useState, useEffect } from 'react';
import SliderInput from './SliderInput';
import LedgerResults from './LedgerResults';

export default function Calculator({ mode }) {
  // Common inputs
  const [amount, setAmount] = useState(mode === 'sip' ? 5000 : 100000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);
  
  // Results
  const [invested, setInvested] = useState(0);
  const [returns, setReturns] = useState(0);
  const [maturity, setMaturity] = useState(0);

  // Update defaults when mode switches
  useEffect(() => {
    if (mode === 'sip') {
      setAmount(5000);
    } else {
      setAmount(100000);
    }
    setRate(12);
    setYears(10);
  }, [mode]);

  useEffect(() => {
    calculateResults();
  }, [amount, rate, years, mode]);

  const calculateResults = () => {
    let inv = 0;
    let mat = 0;

    if (mode === 'sip') {
      const monthlyRate = rate / 12 / 100;
      const months = years * 12;
      inv = amount * months;
      
      // Prevent division by zero if rate is 0
      if (monthlyRate === 0) {
        mat = inv;
      } else {
        mat = amount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
      }
    } else {
      // Lumpsum
      inv = amount;
      mat = amount * Math.pow(1 + rate / 100, years);
    }

    setInvested(Math.round(inv));
    setMaturity(Math.round(mat));
    setReturns(Math.round(mat - inv));
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const formatPercent = (val) => `${val}%`;
  const formatYears = (val) => `${val} Yr`;

  return (
    <div className="calculator-wrapper">
      <SliderInput
        label={mode === 'sip' ? "Monthly investment" : "Total investment"}
        value={amount}
        min={mode === 'sip' ? 500 : 5000}
        max={mode === 'sip' ? 100000 : 5000000}
        step={mode === 'sip' ? 500 : 5000}
        onChange={setAmount}
        formatValue={formatCurrency}
      />
      
      <SliderInput
        label="Expected return rate (p.a)"
        value={rate}
        min={1}
        max={30}
        step={0.5}
        onChange={setRate}
        formatValue={formatPercent}
      />

      <SliderInput
        label="Time period"
        value={years}
        min={1}
        max={40}
        step={1}
        onChange={setYears}
        formatValue={formatYears}
      />

      <LedgerResults
        invested={invested}
        returns={returns}
        maturity={maturity}
        formatCurrency={formatCurrency}
        onCalculate={calculateResults}
      />
    </div>
  );
}
