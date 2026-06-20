import React from 'react';

export default function SliderInput({ 
  label, 
  value, 
  min, 
  max, 
  step = 1, 
  onChange, 
  formatValue 
}) {
  return (
    <div className="slider-container">
      <div className="slider-header">
        <label className="slider-label">{label}</label>
        <div className="slider-value data-font">
          {formatValue ? formatValue(value) : value}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        style={{
          background: `linear-gradient(to right, var(--color-accent) 0%, var(--color-accent) ${((value - min) / (max - min)) * 100}%, var(--color-border) ${((value - min) / (max - min)) * 100}%, var(--color-border) 100%)`
        }}
      />
    </div>
  );
}
