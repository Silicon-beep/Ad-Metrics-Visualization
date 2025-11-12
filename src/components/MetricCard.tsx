import React from 'react';
import { MetricCardProps } from '../types/metrics';
import './MetricCard.css';

export const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  unit = '', 
  trend = 'neutral',
  icon = '📊'
}) => {
  const getTrendSymbol = () => {
    if (trend === 'up') return '↑';
    if (trend === 'down') return '↓';
    return '→';
  };

  const getTrendClass = () => {
    if (trend === 'up') return 'trend-up';
    if (trend === 'down') return 'trend-down';
    return 'trend-neutral';
  };

  return (
    <div className="metric-card">
      <div className="metric-header">
        <span className="metric-icon">{icon}</span>
        <h3 className="metric-title">{title}</h3>
      </div>
      <div className="metric-value">
        <span className="value">{value}</span>
        {unit && <span className="unit">{unit}</span>}
      </div>
      <div className={`metric-trend ${getTrendClass()}`}>
        <span className="trend-symbol">{getTrendSymbol()}</span>
        <span className="trend-text">{trend}</span>
      </div>
    </div>
  );
};
