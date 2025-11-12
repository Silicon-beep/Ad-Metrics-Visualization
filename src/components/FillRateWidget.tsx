import React from 'react';
import './FillRateWidget.css';

interface FillRateWidgetProps {
  fillRate: number;
}

export const FillRateWidget: React.FC<FillRateWidgetProps> = ({ fillRate }) => {
  const getColor = (rate: number) => {
    if (rate >= 85) return '#46d369'; // Green
    if (rate >= 70) return '#ffa500'; // Orange
    return '#e50914'; // Red
  };

  const color = getColor(fillRate);
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (fillRate / 100) * circumference;

  return (
    <div className="fill-rate-widget">
      <h2 className="widget-title">Fill Rate</h2>
      <div className="gauge-container">
        <svg className="gauge-svg" viewBox="0 0 160 160">
          {/* Background circle */}
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#2a2a2a"
            strokeWidth="12"
          />
          {/* Progress circle */}
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 80 80)"
            style={{
              transition: 'stroke-dashoffset 0.5s ease',
            }}
          />
        </svg>
        <div className="gauge-value">
          <span className="value-text">{fillRate.toFixed(1)}</span>
          <span className="value-unit">%</span>
        </div>
      </div>
      <div className="fill-rate-status" style={{ color }}>
        {fillRate >= 85 ? '✓ Excellent' : fillRate >= 70 ? '⚠ Good' : '⚠ Low'}
      </div>
    </div>
  );
};
